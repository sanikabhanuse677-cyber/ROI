/* ============================================================
   ROOTS OF INDIA — script.js
   Full app logic: routing, rendering, quiz, search, favorites
   ============================================================ */

'use strict';

// ─── STATE ──────────────────────────────────────────────────
const State = {
  view: 'home',           // home | category | topic | quiz | favorites | map
  categoryId: null,
  topicId: null,
  favorites: JSON.parse(localStorage.getItem('roi_favorites') || '[]'),
  theme: localStorage.getItem('roi_theme') || 'light',
  quizIdx: 0,
  quizAnswered: false,
  quizScore: 0,
  quizDone: false,
  mapRegion: null
};

// ─── LOADER MESSAGES ────────────────────────────────────────
const loaderMsgs = [
  'Gathering cultural heritage…',
  'Weaving threads of tradition…',
  'Tuning the ancient ragas…',
  'Unrolling the Phad scrolls…',
  'Lighting the Kathakali lamp…'
];

// ─── INIT ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(State.theme);
  animateLoader();
  setTimeout(bootApp, 2000);
});

function animateLoader() {
  let i = 0;
  const el = document.getElementById('loaderMsg');
  setInterval(() => {
    if (el) { el.textContent = loaderMsgs[i % loaderMsgs.length]; i++; }
  }, 500);
}

function bootApp() {
  document.getElementById('loader').classList.add('hidden');
  document.getElementById('appShell').classList.add('visible');
  buildSidebar();
  updateFavCount();
  bindTopbar();
  bindSidebarExtras();
  bindSearchInput();
  // Play welcome sound (if file added to MusicMap['__welcome__'].src)
  playWelcomeSound();
  renderHome();
}

// ─── THEME ──────────────────────────────────────────────────
function applyTheme(t) {
  document.body.setAttribute('data-theme', t);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.textContent = t === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  State.theme = State.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('roi_theme', State.theme);
  applyTheme(State.theme);
}

// ─── SIDEBAR ────────────────────────────────────────────────
function buildSidebar() {
  const nav = document.getElementById('sidebarNav');
  nav.innerHTML = '';
  RootsData.categories.forEach(cat => {
    const wrap = document.createElement('div');
    wrap.className = 'nav-cat';
    wrap.innerHTML = `
      <button class="nav-cat-btn" data-cat="${cat.id}">
        <span class="nav-cat-icon">${cat.icon}</span>
        <span class="nav-cat-label">${cat.label}</span>
        <span class="nav-cat-arrow">›</span>
      </button>
      <div class="nav-topics" id="navTopics_${cat.id}">
        ${cat.topics.map(t => `
          <button class="nav-topic-btn" data-cat="${cat.id}" data-topic="${t.id}">
            <span>${t.emoji}</span>
            <span>${t.title}</span>
          </button>
        `).join('')}
      </div>
    `;
    nav.appendChild(wrap);
  });
}

function highlightSidebar(catId, topicId) {
  document.querySelectorAll('.nav-cat-btn').forEach(b => {
    const isActive = b.dataset.cat === catId;
    b.classList.toggle('active', isActive);
    b.classList.toggle('open', isActive);
    const topics = document.getElementById(`navTopics_${b.dataset.cat}`);
    if (topics) topics.classList.toggle('open', isActive);
  });
  document.querySelectorAll('.nav-topic-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.topic === topicId);
  });
}

// ─── TOPBAR / NAV BINDINGS ──────────────────────────────────
function bindTopbar() {
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);
  document.getElementById('ambientToggle').addEventListener('click', toggleAmbient);
  document.getElementById('hamburger').addEventListener('click', toggleMobileSidebar);
  document.getElementById('sidebarOverlay').addEventListener('click', closeMobileSidebar);
}

function bindSidebarExtras() {
  document.getElementById('favBtn').addEventListener('click', () => renderFavorites());
  document.getElementById('quizBtn').addEventListener('click', () => renderQuiz());
  document.getElementById('mapBtn').addEventListener('click', () => renderMapView());

  // event delegation on sidebar nav
  document.getElementById('sidebarNav').addEventListener('click', e => {
    const catBtn = e.target.closest('.nav-cat-btn');
    const topicBtn = e.target.closest('.nav-topic-btn');
    if (catBtn) {
      const cid = catBtn.dataset.cat;
      const isOpen = catBtn.classList.contains('open');
      document.querySelectorAll('.nav-cat-btn').forEach(b => { b.classList.remove('open'); });
      document.querySelectorAll('.nav-topics').forEach(t => { t.classList.remove('open'); });
      if (!isOpen) {
        catBtn.classList.add('open');
        document.getElementById(`navTopics_${cid}`).classList.add('open');
        renderCategory(cid);
      } else {
        renderHome();
      }
    }
    if (topicBtn) {
      renderTopicDetail(topicBtn.dataset.cat, topicBtn.dataset.topic);
    }
  });
}

function toggleMobileSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const burger = document.getElementById('hamburger');
  const open = sidebar.classList.toggle('mobile-open');
  overlay.classList.toggle('visible', open);
  burger.classList.toggle('open', open);
}
function closeMobileSidebar() {
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.getElementById('sidebarOverlay').classList.remove('visible');
  document.getElementById('hamburger').classList.remove('open');
}

// ─── BREADCRUMB ─────────────────────────────────────────────
function setBreadcrumb(crumbs) {
  const bc = document.getElementById('breadcrumb');
  bc.innerHTML = crumbs.map((c, i) => {
    if (i < crumbs.length - 1)
      return `<span class="crumb-link" data-action="${c.action || ''}">${c.label}</span><span class="crumb-sep">›</span>`;
    return `<span>${c.label}</span>`;
  }).join('');
  bc.querySelectorAll('.crumb-link').forEach(el => {
    el.addEventListener('click', () => {
      const a = el.dataset.action;
      if (a === 'home') renderHome();
      else if (a && a.startsWith('cat:')) renderCategory(a.split(':')[1]);
    });
  });
}

// ─── CONTENT PANEL ──────────────────────────────────────────
function setContent(html) {
  const panel = document.getElementById('contentPanel');
  panel.style.opacity = '0';
  panel.style.transform = 'translateY(12px)';
  setTimeout(() => {
    panel.innerHTML = html;
    panel.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    panel.style.opacity = '1';
    panel.style.transform = 'translateY(0)';
  }, 80);
}

// ─── COUNT HELPERS ───────────────────────────────────────────
function getTotalTopics() { return RootsData.categories.reduce((a, c) => a + c.topics.length, 0); }
function getTotalSubtopics() { return RootsData.categories.reduce((a, c) => a + c.topics.reduce((b, t) => b + (t.subtopics ? t.subtopics.length : 0), 0), 0); }

// ─── HOME ───────────────────────────────────────────────────
function renderHome() {
  State.view = 'home'; State.categoryId = null; State.topicId = null;
  closeMobileSidebar();
  setBreadcrumb([{ label: 'Home', action: 'home' }]);
  highlightSidebar(null, null);
  // ── Music: home bg music ──
  playMusic('__home__');
  // ── Show home background image (if src set in homeBgImg) ──
  showHomeBg(true);

  const catCards = RootsData.categories.map(cat => `
    <div class="cat-card" style="--card-color:${cat.color}" data-cat="${cat.id}">
      <span class="cat-card-count">${cat.topics.length} topics</span>
      <span class="cat-card-icon">${cat.icon}</span>
      <div class="cat-card-title">${cat.label}</div>
      <div class="cat-card-desc">${cat.description}</div>
    </div>
  `).join('');

  setContent(`
    <div class="home-hero madhubani-border">
      <span class="home-hero-devanagari">भारतीय सांस्कृतिक विरासत</span>
      <h1>India's Living<br/>Cultural Heritage</h1>
      <p>Explore the art forms, dance traditions, music gharanas, and textile heritage of the world's oldest living civilisation — curated, contextualised, and beautifully presented.</p>
      <div class="home-hero-ornament">🪷</div>
    </div>

    <div class="home-stats">
      <div class="stat-card">
        <div class="stat-number">${RootsData.categories.length}</div>
        <div class="stat-label">Categories</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${getTotalTopics()}</div>
        <div class="stat-label">Art Forms</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${getTotalSubtopics()}</div>
        <div class="stat-label">Sub-traditions</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${RootsData.quiz.length}</div>
        <div class="stat-label">Quiz Questions</div>
      </div>
    </div>

    <div class="section-header">
      <div class="section-title">Explore by Category</div>
    </div>
    <div class="cat-grid" id="catGrid">${catCards}</div>

    <div class="ornamental-divider"><span>🌸</span></div>

    <div class="section-header">
      <div class="section-title">Quick Actions</div>
    </div>
    <div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:32px;">
      <button class="btn-primary" onclick="renderQuiz()">📝 Take the Quiz</button>
      <button class="btn-secondary" onclick="renderMapView()">🗺️ Explore Map</button>
      <button class="btn-secondary" onclick="renderFavorites()">🔖 My Favorites</button>
    </div>
  `);

  document.getElementById('catGrid').addEventListener('click', e => {
    const card = e.target.closest('.cat-card');
    if (card) renderCategory(card.dataset.cat);
  });
}

// ─── HOME BG HELPER ─────────────────────────────────────────
function showHomeBg(show) {
  const layer = document.getElementById('homeBgLayer');
  const img   = document.getElementById('homeBgImg');
  if (!layer) return;
  // Only show if img has a real src assigned
  const hasSrc = img && img.src && !img.src.endsWith('index.html') && img.getAttribute('src') !== '';
  layer.style.display = (show && hasSrc) ? 'block' : 'none';
}

// ─── CATEGORY ───────────────────────────────────────────────
function renderCategory(catId) {
  const cat = RootsData.categories.find(c => c.id === catId);
  if (!cat) return;
  State.view = 'category'; State.categoryId = catId; State.topicId = null;
  closeMobileSidebar();
  setBreadcrumb([{ label: 'Home', action: 'home' }, { label: cat.label }]);
  highlightSidebar(catId, null);
  // ── Music: stop home music, no topic music at category level ──
  stopMusic();
  showHomeBg(false);

  const cards = cat.topics.map(t => topicCardHTML(t, catId)).join('');

  setContent(`
    <button class="back-btn" onclick="renderHome()">← Back to Home</button>
    <div class="topics-header" style="--cat-color:${cat.color}">
      <span class="topics-header-icon">${cat.icon}</span>
      <div>
        <div class="topics-header-title">${cat.label}</div>
        <div class="topics-header-desc">${cat.description}</div>
      </div>
    </div>
    <div class="topic-grid" id="topicGrid">${cards}</div>
  `);

  bindTopicGrid(catId);
}

function topicCardHTML(t, catId) {
  const isFav = State.favorites.includes(t.id);
  return `
    <div class="topic-card" data-cat="${catId}" data-topic="${t.id}">
      <div class="topic-card-top">
        <span class="topic-card-emoji">${t.emoji}</span>
        <button class="fav-btn ${isFav ? 'active' : ''}" data-id="${t.id}" title="Bookmark" aria-label="Favorite">${isFav ? '🔖' : '🏷️'}</button>
      </div>
      <div class="topic-card-title">${t.title}</div>
      <div class="topic-card-summary">${t.summary}</div>
      <div class="topic-card-tags">${(t.tags || []).slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
    </div>
  `;
}

function bindTopicGrid(catId) {
  const grid = document.getElementById('topicGrid');
  if (!grid) return;
  grid.addEventListener('click', e => {
    const favBtn = e.target.closest('.fav-btn');
    const card = e.target.closest('.topic-card');
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(favBtn.dataset.id, favBtn);
    } else if (card) {
      renderTopicDetail(card.dataset.cat || catId, card.dataset.topic);
    }
  });
}

// ─── TOPIC DETAIL ────────────────────────────────────────────
function renderTopicDetail(catId, topicId) {
  const cat = RootsData.categories.find(c => c.id === catId);
  if (!cat) return;
  const t = cat.topics.find(x => x.id === topicId);
  if (!t) return;
  State.view = 'topic'; State.categoryId = catId; State.topicId = topicId;
  closeMobileSidebar();
  setBreadcrumb([
    { label: 'Home', action: 'home' },
    { label: cat.label, action: `cat:${catId}` },
    { label: t.title }
  ]);
  highlightSidebar(catId, topicId);
  // ── Music: play this topic's music file ──
  showHomeBg(false);
  playMusic(topicId);

  const isFav = State.favorites.includes(t.id);
  const subtopics = (t.subtopics || []).map((s, i) => `
    <div class="accordion-section">
      <button class="accordion-header" data-idx="${i}">
        <span class="accordion-number">${String(i + 1).padStart(2, '0')}</span>
        <span class="accordion-title">${s.title}</span>
        <span class="accordion-arrow">▾</span>
      </button>
      <div class="accordion-body" id="acc_${i}">
        <div class="accordion-body-inner">${s.content}</div>
      </div>
    </div>
  `).join('');

  setContent(`
    <button class="back-btn" onclick="renderCategory('${catId}')">← Back to ${cat.label}</button>
    <div class="topic-detail">
      <div class="topic-detail-header">
        <div class="detail-top">
          <span class="detail-emoji-large">${t.emoji}</span>
          <button class="detail-fav-btn ${isFav ? 'active' : ''}" id="detailFavBtn" data-id="${t.id}" title="Bookmark">
            ${isFav ? '🔖' : '🏷️'}
          </button>
        </div>
        <h1 class="detail-title">${t.title}</h1>
        <div class="detail-meta">
          <span class="detail-meta-pill">🗺️ ${t.state || 'India'}</span>
          <span class="detail-meta-pill">${cat.icon} ${cat.label}</span>
          ${(t.tags || []).slice(0, 2).map(tag => `<span class="detail-meta-pill">🏷 ${tag}</span>`).join('')}
        </div>
        <div class="detail-summary">${t.summary}</div>
      </div>

      ${subtopics ? `
        <div style="margin-bottom:8px;font-family:'Cormorant Garamond',serif;font-size:1.3rem;font-weight:700;color:var(--text);">
          Sub-traditions & Styles
        </div>
        <div id="accordionContainer">${subtopics}</div>
      ` : ''}
    </div>
  `);

  // Accordion logic
  const container = document.getElementById('accordionContainer');
  if (container) {
    container.addEventListener('click', e => {
      const btn = e.target.closest('.accordion-header');
      if (!btn) return;
      const idx = btn.dataset.idx;
      const body = document.getElementById(`acc_${idx}`);
      const isOpen = btn.classList.contains('open');
      // close all
      container.querySelectorAll('.accordion-header').forEach(b => b.classList.remove('open'));
      container.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));
      if (!isOpen) { btn.classList.add('open'); body.classList.add('open'); }
    });
  }

  // Fav button in detail
  const dfb = document.getElementById('detailFavBtn');
  if (dfb) {
    dfb.addEventListener('click', () => toggleFavorite(dfb.dataset.id, dfb, true));
  }
}

// ─── FAVORITES ───────────────────────────────────────────────
function toggleFavorite(id, btn, isDetail) {
  const idx = State.favorites.indexOf(id);
  if (idx === -1) {
    State.favorites.push(id);
    if (btn) { btn.classList.add('active'); btn.textContent = '🔖'; }
    showToast('🔖 Added to favorites');
  } else {
    State.favorites.splice(idx, 1);
    if (btn) { btn.classList.remove('active'); btn.textContent = '🏷️'; }
    showToast('Removed from favorites');
    if (State.view === 'favorites') setTimeout(renderFavorites, 200);
  }
  localStorage.setItem('roi_favorites', JSON.stringify(State.favorites));
  updateFavCount();
}

function updateFavCount() {
  const el = document.getElementById('favCount');
  if (!el) return;
  el.textContent = State.favorites.length;
  el.classList.toggle('show', State.favorites.length > 0);
}

function renderFavorites() {
  State.view = 'favorites';
  setBreadcrumb([{ label: 'Home', action: 'home' }, { label: 'My Favorites' }]);
  highlightSidebar(null, null);
  stopMusic();
  showHomeBg(false);

  if (State.favorites.length === 0) {
    setContent(`
      <div class="favorites-empty">
        <div class="favorites-empty-icon">🔖</div>
        <div class="favorites-empty-title">No favorites yet</div>
        <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:24px;">Browse the categories and bookmark what interests you.</p>
        <button class="btn-primary" onclick="renderHome()">Explore Now</button>
      </div>
    `);
    return;
  }

  const cards = [];
  RootsData.categories.forEach(cat => {
    cat.topics.forEach(t => {
      if (State.favorites.includes(t.id)) cards.push(topicCardHTML(t, cat.id));
    });
  });

  setContent(`
    <div class="section-header">
      <div class="section-title">🔖 My Favorites</div>
    </div>
    <div class="topic-grid" id="topicGrid">${cards.join('')}</div>
  `);

  // bind for all categories
  const grid = document.getElementById('topicGrid');
  if (!grid) return;
  grid.addEventListener('click', e => {
    const favBtn = e.target.closest('.fav-btn');
    const card = e.target.closest('.topic-card');
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(favBtn.dataset.id, favBtn);
    } else if (card) {
      const catId = card.dataset.cat;
      renderTopicDetail(catId, card.dataset.topic);
    }
  });
}

// ─── QUIZ ────────────────────────────────────────────────────
function renderQuiz() {
  State.view = 'quiz';
  State.quizIdx = 0; State.quizScore = 0; State.quizAnswered = false; State.quizDone = false;
  setBreadcrumb([{ label: 'Home', action: 'home' }, { label: 'Quiz' }]);
  highlightSidebar(null, null);
  stopMusic();
  showHomeBg(false);
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const total = RootsData.quiz.length;
  if (State.quizIdx >= total) { renderQuizResult(); return; }
  const q = RootsData.quiz[State.quizIdx];
  const pct = (State.quizIdx / total * 100).toFixed(1);

  const optionsHTML = q.options.map((opt, i) => `
    <button class="quiz-option" data-idx="${i}">${opt}</button>
  `).join('');

  setContent(`
    <div class="quiz-view">
      <div class="quiz-header">
        <div class="quiz-header-title">India Heritage Quiz</div>
        <div class="quiz-header-sub">Test your knowledge of India's living traditions</div>
      </div>
      <div class="quiz-progress-wrap">
        <div class="quiz-progress-label">
          <span>Question ${State.quizIdx + 1} of ${total}</span>
          <span>Score: ${State.quizScore}</span>
        </div>
        <div class="quiz-progress-bar">
          <div class="quiz-progress-fill" style="width:${pct}%"></div>
        </div>
      </div>
      <div class="quiz-card">
        <div class="quiz-q-num">Question ${State.quizIdx + 1}</div>
        <div class="quiz-question">${q.q}</div>
        <div class="quiz-options" id="quizOptions">${optionsHTML}</div>
        <div class="quiz-actions">
          <button class="btn-secondary" onclick="renderHome()">Exit Quiz</button>
          <button class="btn-primary" id="nextBtn" style="display:none;" onclick="advanceQuiz()">
            ${State.quizIdx < total - 1 ? 'Next Question →' : 'See Results'}
          </button>
        </div>
      </div>
    </div>
  `);

  document.getElementById('quizOptions').addEventListener('click', e => {
    const btn = e.target.closest('.quiz-option');
    if (!btn || State.quizAnswered) return;
    State.quizAnswered = true;
    const chosen = parseInt(btn.dataset.idx);
    const correct = q.answer;
    const opts = document.querySelectorAll('.quiz-option');
    opts.forEach(o => o.disabled = true);
    if (chosen === correct) {
      btn.classList.add('correct');
      State.quizScore++;
      showToast('✅ Correct!');
    } else {
      btn.classList.add('wrong');
      opts[correct].classList.add('reveal');
      showToast('❌ Incorrect — see the correct answer highlighted');
    }
    document.getElementById('nextBtn').style.display = 'inline-flex';
  });
}

function advanceQuiz() {
  State.quizIdx++;
  State.quizAnswered = false;
  renderQuizQuestion();
}

function renderQuizResult() {
  const total = RootsData.quiz.length;
  const pct = Math.round(State.quizScore / total * 100);
  let msg = '', medal = '';
  if (pct >= 90) { msg = 'Outstanding! You\'re a Heritage Master!'; medal = '🏆🥇🌟'; }
  else if (pct >= 70) { msg = 'Excellent! Deep knowledge of India\'s culture!'; medal = '🥈🎉'; }
  else if (pct >= 50) { msg = 'Good effort! Keep exploring the traditions.'; medal = '🥉👍'; }
  else { msg = 'Keep learning — India\'s heritage is endless!'; medal = '📚🌱'; }

  setContent(`
    <div class="quiz-view">
      <div class="quiz-result">
        <div class="quiz-medals">${medal}</div>
        <div class="quiz-result-score">${pct}%</div>
        <div class="quiz-result-msg">${msg}</div>
        <div class="quiz-result-sub">You scored ${State.quizScore} out of ${total} questions correctly.</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
          <button class="btn-primary" onclick="renderQuiz()">🔄 Try Again</button>
          <button class="btn-secondary" onclick="renderHome()">🏠 Home</button>
        </div>
      </div>
    </div>
  `);
}

// ─── MAP VIEW ────────────────────────────────────────────────
function renderMapView() {
  State.view = 'map';
  setBreadcrumb([{ label: 'Home', action: 'home' }, { label: 'Regional Map' }]);
  highlightSidebar(null, null);
  stopMusic();
  showHomeBg(false);

  const colorMap = {};
  RootsData.regions.forEach(r => { colorMap[r.id] = r.color; });

  // Simplified India SVG with 6 regions as path shapes
  const svgMap = `
<svg class="india-map-svg" viewBox="0 0 320 400" xmlns="http://www.w3.org/2000/svg">
  <!-- North East -->
  <path class="map-region" data-region="northeast" fill="${colorMap.northeast}"
    d="M230,40 L280,30 L310,60 L295,90 L260,100 L240,80 Z"/>
  <!-- North India -->
  <path class="map-region" data-region="north" fill="${colorMap.north}"
    d="M80,30 L180,20 L230,40 L240,80 L220,110 L180,120 L140,130 L100,110 L70,90 Z"/>
  <!-- West India -->
  <path class="map-region" data-region="west" fill="${colorMap.west}"
    d="M60,100 L100,110 L130,140 L120,190 L90,220 L60,230 L40,200 L30,160 L40,120 Z"/>
  <!-- Central India -->
  <path class="map-region" data-region="central" fill="${colorMap.central}"
    d="M100,110 L180,120 L210,140 L200,180 L170,200 L130,210 L90,220 L120,190 L130,140 Z"/>
  <!-- East India -->
  <path class="map-region" data-region="east" fill="${colorMap.east}"
    d="M180,120 L240,80 L260,100 L270,140 L250,170 L220,190 L200,180 L210,140 Z"/>
  <!-- South India -->
  <path class="map-region" data-region="south" fill="${colorMap.south}"
    d="M60,230 L90,220 L130,210 L170,200 L220,190 L230,230 L210,270 L180,310 L150,340 L130,360 L110,350 L90,320 L70,290 L50,260 Z"/>
  <!-- Region labels -->
  <text x="265" y="68" font-size="7" fill="white" text-anchor="middle" font-family="DM Sans,sans-serif" pointer-events="none">NE</text>
  <text x="155" y="80" font-size="8" fill="white" text-anchor="middle" font-family="DM Sans,sans-serif" pointer-events="none">North</text>
  <text x="65" y="170" font-size="8" fill="white" text-anchor="middle" font-family="DM Sans,sans-serif" pointer-events="none">West</text>
  <text x="155" y="165" font-size="8" fill="white" text-anchor="middle" font-family="DM Sans,sans-serif" pointer-events="none">Central</text>
  <text x="230" y="150" font-size="8" fill="white" text-anchor="middle" font-family="DM Sans,sans-serif" pointer-events="none">East</text>
  <text x="140" y="285" font-size="8" fill="white" text-anchor="middle" font-family="DM Sans,sans-serif" pointer-events="none">South</text>
</svg>`;

  const legendHTML = RootsData.regions.map(r => `
    <div class="legend-item" data-region="${r.id}">
      <div class="legend-dot" style="background:${r.color}"></div>
      <span>${r.label}</span>
    </div>
  `).join('');

  setContent(`
    <div class="map-view">
      <div class="map-container">
        <div class="map-title">Explore by Region</div>
        ${svgMap}
        <div class="map-legend" id="mapLegend">${legendHTML}</div>
      </div>
      <div class="map-results" id="mapResults">
        <div style="color:var(--text-muted);font-size:0.85rem;padding:20px 0;">
          Click a region on the map to explore its cultural traditions.
        </div>
      </div>
    </div>
  `);

  document.querySelectorAll('.map-region').forEach(el => {
    el.addEventListener('click', () => filterByRegion(el.dataset.region));
    el.addEventListener('mouseenter', () => showToast('🗺️ ' + (RootsData.regions.find(r => r.id === el.dataset.region)?.label || '')));
  });

  document.getElementById('mapLegend').addEventListener('click', e => {
    const item = e.target.closest('.legend-item');
    if (item) filterByRegion(item.dataset.region);
  });
}

function filterByRegion(regionId) {
  State.mapRegion = regionId;
  const region = RootsData.regions.find(r => r.id === regionId);
  if (!region) return;

  // highlight map
  document.querySelectorAll('.map-region').forEach(el => el.classList.toggle('selected', el.dataset.region === regionId));
  document.querySelectorAll('.legend-item').forEach(el => el.classList.toggle('selected', el.dataset.region === regionId));

  // gather matching topics
  const matches = [];
  RootsData.categories.forEach(cat => {
    cat.topics.forEach(t => {
      if ((t.region || '').toLowerCase() === regionId.toLowerCase()) {
        matches.push({ t, catId: cat.id, catLabel: cat.label, catIcon: cat.icon });
      }
    });
  });

  const results = document.getElementById('mapResults');
  if (!results) return;
  if (matches.length === 0) {
    results.innerHTML = `<div class="no-results"><div class="no-results-icon">🔍</div><div>No items tagged for this region yet.</div></div>`;
    return;
  }
  results.innerHTML = `
    <div class="map-results-header">${region.label} — ${matches.length} traditions</div>
    ${matches.map(({ t, catId, catLabel, catIcon }) => `
      <div class="map-result-card" data-cat="${catId}" data-topic="${t.id}">
        <span class="map-result-emoji">${t.emoji}</span>
        <div>
          <div class="map-result-title">${t.title}</div>
          <div class="map-result-cat">${catIcon} ${catLabel} · ${t.state || ''}</div>
        </div>
      </div>
    `).join('')}
  `;
  results.querySelectorAll('.map-result-card').forEach(card => {
    card.addEventListener('click', () => renderTopicDetail(card.dataset.cat, card.dataset.topic));
  });
}

// ─── SEARCH ──────────────────────────────────────────────────
function bindSearchInput() {
  const input = document.getElementById('searchInput');
  const resultsEl = document.getElementById('searchResults');
  if (!input || !resultsEl) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { resultsEl.classList.remove('open'); resultsEl.innerHTML = ''; return; }
    const results = searchAll(q);
    if (results.length === 0) {
      resultsEl.innerHTML = `<div class="search-empty">No results for "${input.value}"</div>`;
    } else {
      resultsEl.innerHTML = results.slice(0, 8).map(r => `
        <div class="search-item" data-cat="${r.catId}" data-topic="${r.t.id}">
          <span class="search-item-icon">${r.t.emoji}</span>
          <div>
            <div class="search-item-title">${highlightMatch(r.t.title, q)}</div>
            <div class="search-item-cat">${r.catLabel}</div>
          </div>
        </div>
      `).join('');
    }
    resultsEl.classList.add('open');
    resultsEl.querySelectorAll('.search-item').forEach(item => {
      item.addEventListener('click', () => {
        input.value = '';
        resultsEl.classList.remove('open');
        resultsEl.innerHTML = '';
        renderTopicDetail(item.dataset.cat, item.dataset.topic);
      });
    });
  });

  input.addEventListener('focus', () => { if (input.value.trim()) resultsEl.classList.add('open'); });
  document.addEventListener('click', e => {
    if (!e.target.closest('.search-wrap')) { resultsEl.classList.remove('open'); }
  });
}

function searchAll(q) {
  const results = [];
  RootsData.categories.forEach(cat => {
    cat.topics.forEach(t => {
      const haystack = [t.title, t.summary, ...(t.tags || []), ...(t.subtopics || []).map(s => s.title)]
        .join(' ').toLowerCase();
      if (haystack.includes(q)) results.push({ t, catId: cat.id, catLabel: cat.label });
    });
  });
  return results;
}

function highlightMatch(text, q) {
  const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(re, '<mark class="search-highlight">$1</mark>');
}

// ═══════════════════════════════════════════════════════════
// MUSIC SYSTEM
// ═══════════════════════════════════════════════════════════
//
// HOW TO ADD YOUR MUSIC FILES:
// ─────────────────────────────
// 1. Place .mp3 / .ogg / .wav files in the same folder as index.html
//    (or a subfolder like "music/")
//
// 2. Edit the MusicMap object below — set the "src" value for each topic
//    to the path of your audio file.
//    Example:  src: 'music/kathak.mp3'
//
// 3. The home page and loader also have entries — set those too.
//
// 4. Leave src: '' for any topic where you don't have a file yet.
//    The player will silently skip empty sources.
//
// SPECIAL ENTRIES:
//   '__welcome__' → plays once during the loader (welcome sound)
//   '__home__'    → loops on the home screen
//
// All topic entries use the topic ID from data.js as the key.
// ─────────────────────────────────────────────────────────────

const MusicMap = {

  // ── Special screens ──────────────────────────────────────
  '__welcome__': { src: './music/welcome.mp3',  label: 'Welcome',      loop: true },
  '__home__':    { src: './music/Home.mpeg',  label: 'Home Ambient',     loop: true  },

  // ── Folk Art ─────────────────────────────────────────────
  'madhubani':   { src: './music/art.mpeg',  label: 'Madhubani',        loop: true  },
  'warli':       { src: './music/art.mpeg',  label: 'Warli',            loop: true  },
  'pattachitra': { src: './music/art.mpeg',  label: 'Pattachitra',      loop: true  },
  'gond':        { src: './music/art.mpeg',  label: 'Gond Art',         loop: true  },
  'tanjore':     { src: './music/art.mpeg',  label: 'Tanjore',          loop: true  },
  'phad':        { src: './music/art.mpeg',  label: 'Phad Painting',    loop: true  },
  'kalamkari':   { src: './music/art.mpeg',  label: 'Kalamkari',        loop: true  },
  'pichwai':     { src: './music/art.mpeg',  label: 'Pichwai',          loop: true  },
  'miniature':   { src: './music/art.mpeg',  label: 'Mughal Miniature', loop: true  },
  'rangoli':     { src: './music/art.mpeg',  label: 'Rangoli',          loop: true  },

  // ── Dance — Classical ────────────────────────────────────
  'bharatanatyam': { src: './music/raagb.m4a', label: 'Bharatanatyam',   loop: true  },
  'kathak':        { src: './music/raagb.m4a', label: 'Kathak',          loop: true  },
  'odissi':        { src: './music/raagb.m4a', label: 'Odissi',          loop: true  },
  'kuchipudi':     { src: './music/raagb.m4a', label: 'Kuchipudi',       loop: true  },
  'manipuri':      { src: './music/raag.m4a', label: 'Manipuri',        loop: true  },
  'kathakali':     { src: './music/raagb.m4a', label: 'Kathakali',       loop: true  },
  'mohiniyattam':  { src: './music/raagb.m4a', label: 'Mohiniyattam',    loop: true  },
  'sattriya':      { src: './music/raagb.m4a', label: 'Sattriya',        loop: true  },

  // ── Dance — Folk ─────────────────────────────────────────
  'garba':         { src: './music/dhol.m4a', label: 'Garba / Dandiya', loop: true  },
  'bhangra':       { src: './music/dhol.m4a', label: 'Bhangra / Giddha',loop: true  },
  'bihu':          { src: './music/dhol.m4a', label: 'Bihu',            loop: true  },
  'lavani':        { src: './music/dhol.m4a', label: 'Lavani',          loop: true  },
  'chhau':         { src: './music/dhol.m4a', label: 'Chhau',           loop: true  },
  'kalbelia':      { src: './music/dhol.m4a', label: 'Kalbelia',        loop: true  },
  'theyyam':       { src: './music/dhol.m4a', label: 'Theyyam',         loop: true  },
  'yakshagana':    { src: './music/dhol.m4a', label: 'Yakshagana',      loop: true  },

  // ── Music — Gharanas ─────────────────────────────────────
  'kirana':         { src: './music/kirana.m4a', label: 'Kirana Gharana',          loop: true  },
  'agra':           { src: './music/agra.m4a', label: 'Agra Gharana',            loop: true  },
  'gwalior':        { src: './music/gwalior.m4a', label: 'Gwalior Gharana',         loop: true  },
  'patiala':        { src: './music/patiala.m4a', label: 'Patiala Gharana',         loop: true  },
  'jaipur-atrauli': { src: './music/jaipur.m4a', label: 'Jaipur-Atrauli Gharana',  loop: true  },
  'rampur-sahaswan':{ src: './music/rampur.m4a', label: 'Rampur-Sahaswan Gharana', loop: true  },
  'benaras-music':  { src: './music/benares.m4a', label: 'Benaras Gharana',         loop: true  },
  'mewati':         { src: './music/mewat.m4a', label: 'Mewati Gharana',          loop: true  },

  // ── Music — Other Traditions ──────────────────────────────
  'carnatic':       { src: './music/carnatic.m4a', label: 'Carnatic Music',          loop: true  },
  'dhrupad':        { src: './music/dhrupad.m4a', label: 'Dhrupad',                 loop: true  },
  'folk-music':     { src: './music/ifm.m4a', label: 'Indian Folk Music',       loop: true  },

  // ── Traditional Wear ──────────────────────────────────────
  'banarasi-saree':  { src: './music/fs.m4a', label: 'Banarasi',      loop: true  },
  'kanjivaram':      { src: './music/fs.m4a', label: 'Kanjivaram',    loop: true  },
  'phulkari':        { src: './music/fs.m4a', label: 'Phulkari',      loop: true  },
  'chanderi':        { src: './music/fs.m4a', label: 'Chanderi',      loop: true  },
  'bandhani':        { src: './music/fs.m4a', label: 'Bandhani',      loop: true  },
  'kashmiri-pashmina': { src: './music/fs.m4a', label: 'Pashmina',    loop: true  },
  'patola':          { src: './music/fs.m4a', label: 'Patola',        loop: true  },
  'mekhela-chador':  { src: './music/fs.m4a', label: 'Mekhela Chador',loop: true  },
  'sambalpuri':      { src: './music/fs.m4a', label: 'Sambalpuri',    loop: true  },
};

// ── Music Player State ────────────────────────────────────
const MusicPlayer = {
  enabled: true,       // global on/off (the 🎵 button)
  currentKey: null,    // which key is currently playing
};

/**
 * Play music for a given key ('__home__', '__welcome__', or a topic ID).
 * Silently does nothing if:
 *   - music is globally disabled
 *   - the key is already playing
 *   - the src is empty ('')
 */
function playMusic(key) {
  if (!MusicPlayer.enabled) return;
  if (MusicPlayer.currentKey === key) return;           // already playing this

  const entry = MusicMap[key];
  if (!entry || !entry.src) {                           // no file assigned yet
    stopMusic();
    MusicPlayer.currentKey = key;                       // track the key even if silent
    return;
  }

  const audio = document.getElementById('bgAudio');
  if (!audio) return;

  // Fade out old, then swap
  fadeAudio(audio, 0, 400, () => {
    audio.src = entry.src;
    audio.loop = entry.loop !== false;
    audio.volume = 0;
    audio.play().then(() => {
      fadeAudio(audio, 0.35, 800);
      updateMusicBar(entry.label);
    }).catch(() => {
      // autoplay blocked — user hasn't interacted yet; will retry on next interaction
    });
  });

  MusicPlayer.currentKey = key;
}

/** Stop/pause background music with a fade-out */
function stopMusic() {
  const audio = document.getElementById('bgAudio');
  if (!audio || audio.paused) return;
  fadeAudio(audio, 0, 500, () => {
    audio.pause();
    audio.src = '';
  });
  MusicPlayer.currentKey = null;
}

/** Play the welcome sound once (loader) */
function playWelcomeSound() {
  const welcomeEntry = MusicMap['__welcome__'];
  if (!welcomeEntry || !welcomeEntry.src) return;
  const el = document.getElementById('welcomeAudio');
  if (!el) return;
  el.src = welcomeEntry.src;
  el.volume = 0.7;
  el.play().catch(() => {});
}

/** Linear volume fade helper */
function fadeAudio(audioEl, targetVol, durationMs, cb) {
  const steps = 20;
  const interval = durationMs / steps;
  const startVol = audioEl.volume;
  const delta = (targetVol - startVol) / steps;
  let count = 0;
  const t = setInterval(() => {
    count++;
    audioEl.volume = Math.max(0, Math.min(1, audioEl.volume + delta));
    if (count >= steps) {
      clearInterval(t);
      audioEl.volume = targetVol;
      if (cb) cb();
    }
  }, interval);
}

/** Update the now-playing label in the ambient button */
function updateMusicBar(label) {
  const icon = document.getElementById('ambientIcon');
  if (!icon) return;
  // Show a brief "now playing" label, then revert to icon
  const prev = icon.textContent;
  icon.textContent = '♪';
  clearTimeout(MusicPlayer._labelTimer);
  MusicPlayer._labelTimer = setTimeout(() => {
    icon.textContent = MusicPlayer.enabled ? '🔇' : '🎵';
  }, 2000);
}

/** Toggle music globally on/off */
function toggleAmbient() {
  MusicPlayer.enabled = !MusicPlayer.enabled;
  const btn = document.getElementById('ambientToggle');
  const icon = document.getElementById('ambientIcon');
  btn.classList.toggle('active', MusicPlayer.enabled);
  icon.textContent = MusicPlayer.enabled ? '🔇' : '🎵';

  if (MusicPlayer.enabled) {
    // Resume current key
    const key = MusicPlayer.currentKey;
    MusicPlayer.currentKey = null;   // force re-trigger
    playMusic(key || '__home__');
    showToast('🎵 Music on');
  } else {
    stopMusic();
    showToast('🔇 Music off');
  }
}

// ─── TOAST ───────────────────────────────────────────────────
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}
