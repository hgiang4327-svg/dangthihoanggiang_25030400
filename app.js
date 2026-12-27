/* ==========================================================================
   Digital Portfolio — Đặng Thị Hoàng Giang
   Interactive Navigation, Ambient Sparkles, Accordion, Lightbox & .docx Downloads
   ========================================================================== */

(function () {
  'use strict';

  /* Default bundled .docx files (already copied into docs/) */
  const DEFAULT_DOCX = {
    bai1: {
      filename: 'Bai_1_1.4_Thao_tac_tep_tin_va_thu_muc.docx',
      url: 'docs/Bai_1_1.4_Thao_tac_tep_tin_va_thu_muc.docx',
      sizeText: '411 KB',
      label: 'Báo cáo gốc Bài 1 (Mục 1.4)'
    },
    bai2: {
      filename: 'Bai_2_2.4_Tim_kiem_va_danh_gia_thong_tin_hoc_thuat.docx',
      url: 'docs/Bai_2_2.4_Tim_kiem_va_danh_gia_thong_tin_hoc_thuat.docx',
      sizeText: '23 KB',
      label: 'Báo cáo gốc Bài 2 (Mục 2.4)'
    },
    bai3: {
      filename: 'Bai_3_3.4_Viet_Prompt_hieu_qua.docx',
      url: 'docs/Bai_3_3.4_Viet_Prompt_hieu_qua.docx',
      sizeText: '1.12 MB',
      label: 'Báo cáo gốc Bài 3 (Mục 3.4)'
    },
    bai4: {
      filename: 'Bai_4_4.4_Cong_cu_hop_tac_truc_tuyen.docx',
      url: 'docs/Bai_4_4.4_Cong_cu_hop_tac_truc_tuyen.docx',
      sizeText: '773 KB',
      label: 'Báo cáo gốc Bài 4 (Mục 4.4)'
    },
    bai5: {
      filename: 'Bai_5_5.4_AI_tao_sinh_sang_tao_noi_dung.docx',
      url: 'docs/Bai_5_5.4_AI_tao_sinh_sang_tao_noi_dung.docx',
      sizeText: '2.23 MB',
      label: 'Báo cáo gốc Bài 5 (Mục 5.4)'
    },
    bai6: {
      filename: 'Bai_6_6.4_Su_dung_AI_co_trach_nhiem.docx',
      url: 'docs/Bai_6_6.4_Su_dung_AI_co_trach_nhiem.docx',
      sizeText: '680 KB',
      label: 'Báo cáo gốc Bài 6 (Mục 6.4)'
    }
  };

  const HASH_MAP = {
    'gioi-thieu': 'page-1',
    'du-an': 'page-2',
    'tong-ket': 'page-3'
  };
  const PAGE_TO_HASH = {
    'page-1': 'gioi-thieu',
    'page-2': 'du-an',
    'page-3': 'tong-ket'
  };

  /* --------------------------------------------------------------------------
     Toast Utility
     -------------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  /* --------------------------------------------------------------------------
     1. 3-Page Navigation & Header Scroll State
     -------------------------------------------------------------------------- */
  const header = document.getElementById('site-header');
  const mainNav = document.getElementById('main-nav');
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const navBtns = document.querySelectorAll('.nav-btn');
  const pages = document.querySelectorAll('.page-section');

  function activatePage(pageId, pushHash = true) {
    const target = document.getElementById(pageId);
    if (!target) return;

    pages.forEach((p) => {
      p.classList.toggle('active', p.id === pageId);
    });
    navBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.target === pageId);
    });

    if (mainNav) mainNav.classList.remove('open');
    if (pushHash && PAGE_TO_HASH[pageId]) {
      history.replaceState(null, '', '#' + PAGE_TO_HASH[pageId]);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => activatePage(btn.dataset.target));
  });

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      activatePage(el.dataset.nav);
    });
  });

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });
  }

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 18);
  }, { passive: true });

  /* Restore page from hash on load */
  const initialHash = window.location.hash.replace('#', '');
  if (HASH_MAP[initialHash]) {
    activatePage(HASH_MAP[initialHash], false);
  }

  /* --------------------------------------------------------------------------
     2. Accordion Controls (Trang 2)
     -------------------------------------------------------------------------- */
  const projectItems = document.querySelectorAll('.project-item');

  projectItems.forEach((item) => {
    const trigger = item.querySelector('.project-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');
      item.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  const btnExpandAll = document.getElementById('btn-expand-all');
  const btnCollapseAll = document.getElementById('btn-collapse-all');

  if (btnExpandAll) {
    btnExpandAll.addEventListener('click', () => {
      projectItems.forEach((item) => {
        item.classList.add('open');
        const tr = item.querySelector('.project-trigger');
        if (tr) tr.setAttribute('aria-expanded', 'true');
      });
    });
  }

  if (btnCollapseAll) {
    btnCollapseAll.addEventListener('click', () => {
      projectItems.forEach((item) => {
        item.classList.remove('open');
        const tr = item.querySelector('.project-trigger');
        if (tr) tr.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. Prompt Engineering Tabs (Bài 3)
     -------------------------------------------------------------------------- */
  document.querySelectorAll('.prompt-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.project-detail-box');
      if (!group) return;
      group.querySelectorAll('.prompt-tab-btn').forEach((b) => b.classList.remove('active'));
      group.querySelectorAll('.prompt-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = group.querySelector('#' + btn.dataset.ptab);
      if (panel) panel.classList.add('active');
    });
  });

  /* --------------------------------------------------------------------------
     4. Lightbox Image Zoom
     -------------------------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || '';
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    if (lightboxImg) lightboxImg.src = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach((card) => {
    card.addEventListener('click', () => {
      openLightbox(card.dataset.lightbox, card.dataset.caption);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* --------------------------------------------------------------------------
     5. Render Bundled .docx Download Bars (Bài 1–6)
     -------------------------------------------------------------------------- */
  function renderProjectDocxBar(projectId) {
    const bar = document.querySelector(`[data-docx-bar="${projectId}"]`);
    if (!bar) return;

    const def = DEFAULT_DOCX[projectId];
    bar.innerHTML = `
      <div class="docx-info">
        <div class="docx-badge-icon">DOCX</div>
        <div class="docx-meta">
          <div class="docx-filename">${escapeHtml(def.filename)}</div>
          <div class="docx-sub">${escapeHtml(def.label)} · ${escapeHtml(def.sizeText)}</div>
        </div>
      </div>
      <div class="docx-actions">
        <a class="btn btn-sm btn-docx-dl" href="${def.url}" download="${escapeHtml(def.filename)}">
          <svg width="14" height="14"><use href="#ic-download"/></svg> Tải .docx
        </a>
      </div>
    `;
  }

  Object.keys(DEFAULT_DOCX).forEach(renderProjectDocxBar);

  /* --------------------------------------------------------------------------
     6. Ambient Twinkling Bling-Bling Star Canvas
     -------------------------------------------------------------------------- */
  const canvas = document.getElementById('sparkle-canvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const stars = [];
    const STAR_COUNT = 34;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: 3 + Math.random() * 5.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.015,
        driftY: -0.06 - Math.random() * 0.14
      });
    }

    function drawFourPointStar(x, y, r, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#f2c752';
      ctx.shadowColor = 'rgba(247, 212, 104, 0.85)';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const radius = i % 2 === 0 ? r : r * 0.24;
        const angle = (i * Math.PI) / 4;
        if (i === 0) ctx.moveTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
        else ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.phase += s.speed;
        s.y += s.driftY;
        if (s.y < -15) {
          s.y = canvas.height + 15;
          s.x = Math.random() * canvas.width;
        }
        const alpha = 0.12 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase));
        drawFourPointStar(s.x, s.y, s.size * (0.8 + 0.28 * Math.sin(s.phase)), alpha);
      }
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }
})();
