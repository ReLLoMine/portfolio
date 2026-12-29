// Главная страница. Классический скрипт (не модуль) — работает и через file://.
(function () {
  'use strict';

  const { escapeHtml, formatPeriod, totalExperienceLabel } = window.PortfolioShared;
  const resume = window.RESUME_DATA;
  const projects = window.PROJECTS;
  const projectFilters = window.PROJECT_FILTERS;

const CATEGORY_LABEL = {
  infra: 'Инфраструктура',
  tools: 'Инструменты',
  legacy: 'Legacy',
};

const AI_HINT = 'Сделано с активным использованием нейросетей (LLM-агентов)';

/* ------------------------------ Рендер блоков ------------------------------ */

function renderAbout() {
  const aboutEl = document.getElementById('about-text');
  if (aboutEl) {
    aboutEl.innerHTML = resume.about
      .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
      .join('');
  }

  document.querySelectorAll('[data-experience-total]').forEach((el) => {
    el.textContent = totalExperienceLabel(resume.experience);
  });
}

function renderExperience() {
  const timeline = document.getElementById('timeline');
  if (!timeline) return;

  timeline.innerHTML = resume.experience
    .map((item) => {
      const isCurrent = !item.to;
      const period = formatPeriod(item.from, item.to);
      const team = item.team ? ` <span class="team">· ${escapeHtml(item.team)}</span>` : '';
      const highlights = item.highlights?.length
        ? `<ul class="exp-list">${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>`
        : '';
      const tags = item.tags?.length
        ? `<div class="chips">${item.tags.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join('')}</div>`
        : '';
      const summary = item.summary
        ? `<p class="exp-summary">${escapeHtml(item.summary)}</p>`
        : '';

      return `
        <article class="timeline-item reveal${isCurrent ? ' is-current' : ''}">
          <div class="exp-head">
            <h3 class="exp-company">${escapeHtml(item.company)}</h3>
            <span class="exp-period">${escapeHtml(period)}</span>
          </div>
          <p class="exp-role">${escapeHtml(item.position)}${team}</p>
          ${summary}
          ${highlights}
          ${tags}
        </article>`;
    })
    .join('');
}

function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  grid.innerHTML = resume.skills
    .map(
      (group) => `
        <div class="skill-group reveal">
          <h3 class="skill-group__title">${escapeHtml(group.group)}</h3>
          <div class="chips">
            ${group.items.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join('')}
          </div>
        </div>`
    )
    .join('');
}

/* ------------------------------ Проекты ------------------------------ */

const state = { filter: 'all' };
const cardsBySlug = new Map();

function matchesFilter(project, filter) {
  if (filter === 'all') return true;
  if (filter === 'ai') return project.ai;
  return project.category === filter;
}

function projectCardHtml(project) {
  const cover = project.cover
    ? `<img src="${escapeHtml(project.cover)}" alt="" loading="lazy" decoding="async">`
    : `<div class="project-cover__monogram"><span>${escapeHtml(project.coverText || project.title)}</span></div>`;
  const aiBadge = project.ai
    ? `<span class="badge badge--ai" title="${escapeHtml(AI_HINT)}">нейрослоп</span>`
    : '';
  const tags = (project.tags || [])
    .slice(0, 4)
    .map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`)
    .join('');

  return `
    <a class="project-card reveal" href="#project-${escapeHtml(project.slug)}" data-project="${escapeHtml(project.slug)}">
      <div class="project-cover">
        ${cover}
        <div class="project-cover__meta">
          <span class="badge">${escapeHtml(CATEGORY_LABEL[project.category] || project.category)}</span>
          ${aiBadge}
        </div>
      </div>
      <div class="project-body">
        <div class="project-title-row">
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <span class="project-year">${escapeHtml(project.year || '')}</span>
        </div>
        <p class="project-subtitle">${escapeHtml(project.subtitle || '')}</p>
        <div class="project-tags">${tags}</div>
      </div>
    </a>`;
}

function renderFilters() {
  const filtersEl = document.getElementById('project-filters');
  if (!filtersEl) return;

  filtersEl.innerHTML = projectFilters
    .map((filter) => {
      const count = projects.filter((p) => matchesFilter(p, filter.id)).length;
      const active = filter.id === state.filter ? ' is-active' : '';
      return `
        <button type="button" class="filter-btn${active}" data-filter="${escapeHtml(filter.id)}" aria-pressed="${filter.id === state.filter}">
          ${escapeHtml(filter.label)}<span class="count">${count}</span>
        </button>`;
    })
    .join('');
}

function initFilters() {
  const filtersEl = document.getElementById('project-filters');
  if (!filtersEl) return;

  filtersEl.addEventListener('click', (event) => {
    const btn = event.target.closest('.filter-btn');
    if (!btn) return;
    state.filter = btn.dataset.filter;
    renderFilters();
    applyFilter();
  });
}

function applyFilter() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  let visible = 0;
  grid.querySelectorAll('.project-card').forEach((card) => {
    const project = cardsBySlug.get(card.dataset.project);
    const show = project && matchesFilter(project, state.filter);
    card.classList.toggle('is-hidden', !show);
    if (show) visible += 1;
  });
  const empty = document.getElementById('projects-empty');
  if (empty) empty.hidden = visible !== 0;
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  projects.forEach((project) => cardsBySlug.set(project.slug, project));
  grid.innerHTML = projects.map(projectCardHtml).join('');

  grid.addEventListener('click', (event) => {
    const card = event.target.closest('.project-card');
    if (!card) return;
    event.preventDefault();
    openProject(card.dataset.project);
  });
}

/* ------------------------------ Модалка проекта ------------------------------ */

let modal, modalContent, lightbox, lightboxImg;
let lightboxList = [];
let lightboxIndex = 0;
let lastFocus = null;

function projectModalHtml(project) {
  const aiBadge = project.ai
    ? `<span class="badge badge--ai">нейрослоп</span>`
    : '';
  const details = project.details?.length
    ? `<ul class="modal__list">${project.details.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>`
    : '';
  const tags = (project.tags || [])
    .map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`)
    .join('');
  const gallery = project.gallery?.length
    ? `<div class="modal__gallery">
        ${project.gallery
          .map(
            (src, i) =>
              `<button type="button" class="modal__thumb" data-index="${i}" aria-label="Открыть изображение ${i + 1}">
                 <img src="${escapeHtml(src)}" alt="" loading="lazy">
               </button>`
          )
          .join('')}
      </div>`
    : '';
  const repo = project.repo
    ? `<a class="btn btn--primary btn--small" href="${escapeHtml(project.repo)}" target="_blank" rel="noopener noreferrer">
         Открыть на GitHub ↗
       </a>`
    : '';
  const note = project.note
    ? `<span class="modal__note">${escapeHtml(project.note)}</span>`
    : '';
  const aiNote = project.ai
    ? `<span class="modal__note">${escapeHtml(AI_HINT)}</span>`
    : '';
  const footer = repo || note || aiNote
    ? `<div class="modal__footer">${repo}${note}${aiNote}</div>`
    : '';

  return `
    <button type="button" class="modal__close" data-close-modal aria-label="Закрыть">✕</button>
    <div class="modal__head">
      <span class="badge">${escapeHtml(CATEGORY_LABEL[project.category] || project.category)}</span>
      <span class="badge">${escapeHtml(project.year || '')}</span>
      ${aiBadge}
    </div>
    <h2 class="modal__title">${escapeHtml(project.title)}</h2>
    ${project.subtitle ? `<p class="modal__subtitle">${escapeHtml(project.subtitle)}</p>` : ''}
    ${project.description ? `<p class="modal__desc">${escapeHtml(project.description)}</p>` : ''}
    ${details}
    ${tags ? `<div class="chips" style="margin-top:18px">${tags}</div>` : ''}
    ${gallery}
    ${footer}`;
}

function syncModalHash(slug) {
  const next = slug ? `#project-${slug}` : '';
  if (slug) {
    history.replaceState(null, '', next);
  } else if (location.hash.startsWith('#project-')) {
    history.replaceState(null, '', location.pathname + location.search);
  }
}

function openProject(slug) {
  const project = projects.find((p) => p.slug === slug);
  if (!project || !modal) return;

  lastFocus = document.activeElement;
  modalContent.innerHTML = projectModalHtml(project);
  syncModalHash(slug);

  if (!modal.open) modal.showModal();
  modal.querySelector('.modal__box').scrollTop = 0;

  modalContent.querySelectorAll('.modal__thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      openLightbox(project.gallery, Number(thumb.dataset.index));
    });
  });
}

function closeProject() {
  if (!modal?.open) return;
  modal.close();
  syncModalHash(null);
  lastFocus?.focus?.();
}

function initModal() {
  modal = document.getElementById('project-modal');
  modalContent = document.getElementById('project-modal-content');
  if (!modal || !modalContent) return;

  modal.addEventListener('click', (event) => {
    if (event.target === modal || event.target.closest('[data-close-modal]')) {
      closeProject();
    }
  });

  modal.addEventListener('close', () => {
    if (location.hash.startsWith('#project-')) syncModalHash(null);
  });

  const openFromHash = () => {
    if (!location.hash.startsWith('#project-')) return;
    const slug = location.hash.slice('#project-'.length);
    openProject(slug);
  };

  openFromHash();
  window.addEventListener('hashchange', openFromHash);
}

/* ------------------------------ Лайтбокс ------------------------------ */

function showLightboxImage() {
  if (!lightboxImg || !lightboxList.length) return;
  lightboxImg.src = lightboxList[lightboxIndex];
  lightboxImg.alt = '';
  const multiple = lightboxList.length > 1;
  lightbox.querySelector('.lightbox__nav--prev').hidden = !multiple;
  lightbox.querySelector('.lightbox__nav--next').hidden = !multiple;
}

function openLightbox(images, index = 0) {
  if (!lightbox || !images?.length) return;
  lightboxList = images;
  lightboxIndex = index;
  showLightboxImage();
  if (!lightbox.open) lightbox.showModal();
}

function moveLightbox(delta) {
  if (!lightboxList.length) return;
  lightboxIndex = (lightboxIndex + delta + lightboxList.length) % lightboxList.length;
  showLightboxImage();
}

function initLightbox() {
  lightbox = document.getElementById('lightbox');
  lightboxImg = document.getElementById('lightbox-img');
  if (!lightbox || !lightboxImg) return;

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox || event.target.closest('[data-close-lightbox]')) {
      lightbox.close();
    }
  });
  lightbox.querySelector('.lightbox__nav--prev').addEventListener('click', () => moveLightbox(-1));
  lightbox.querySelector('.lightbox__nav--next').addEventListener('click', () => moveLightbox(1));
  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') moveLightbox(-1);
    if (event.key === 'ArrowRight') moveLightbox(1);
  });
}

/* ------------------------------ Навигация и анимации ------------------------------ */

function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) setOpen(false);
  });

  // Подсветка активного раздела
  const sectionIds = ['about', 'experience', 'projects', 'skills'];
  const links = new Map(
    [...nav.querySelectorAll('a[href^="#"]')].map((a) => [a.getAttribute('href').slice(1), a])
  );
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((a) => a.classList.remove('is-active'));
          links.get(entry.target.id)?.classList.add('is-active');
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }
}

let revealObserver;

function observeReveals(root = document) {
  const items = root.querySelectorAll('.reveal:not([data-reveal-ready])');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
  }

  items.forEach((el) => {
    el.dataset.revealReady = '1';
    revealObserver.observe(el);
  });
}

/* ------------------------------ Старт ------------------------------ */

function init() {
  renderAbout();
  renderExperience();
  renderSkills();
  renderFilters();
  initFilters();
  renderProjects();
  initModal();
  initLightbox();
  initNav();
  applyFilter();
  observeReveals();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
})();
