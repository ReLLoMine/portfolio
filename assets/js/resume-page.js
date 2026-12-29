// Страница резюме. Классический скрипт (не модуль) — работает и через file://.
(function () {
  'use strict';

  const {
    escapeHtml,
    formatPeriod,
    personalLine,
    totalExperienceLabel,
    formatUpdated,
  } = window.PortfolioShared;
  const resume = window.RESUME_DATA;

function contactsHtml() {
  const preferred = resume.contacts.find((c) => c.note?.toLowerCase().includes('предпочитаемый'));
  const rest = resume.contacts.filter((c) => c !== preferred);
  const line = (c) => `<a href="${escapeHtml(c.href)}">${escapeHtml(c.label)}</a>`;
  return `
    ${preferred ? `<span class="preferred">${escapeHtml(preferred.note)}: ${line(preferred)}</span>` : ''}
    ${rest.map(line).join('')}`;
}

function experienceHtml() {
  return resume.experience
    .map((item) => {
      const period = formatPeriod(item.from, item.to);
      const [mainPeriod, nowPart] = period.split(' — настоящее время');
      const periodHtml = item.to
        ? escapeHtml(period)
        : `${escapeHtml(mainPeriod)} — <span class="now">настоящее время</span>`;
      const team = item.team ? ` <span class="team">· ${escapeHtml(item.team)}</span>` : '';
      const summary = item.summary
        ? `<p class="resume-entry__summary">${escapeHtml(item.summary)}</p>`
        : '';
      const list = item.highlights?.length
        ? `<ul class="resume-entry__list">${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>`
        : '';
      const tags = item.tags?.length
        ? `<div class="chips">${item.tags.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join('')}</div>`
        : '';
      const link = item.url
        ? `<a class="resume-entry__link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.url.replace(/^https?:\/\//, ''))}</a>`
        : '';

      return `
        <div class="resume-entry">
          <div class="resume-entry__period">${periodHtml}</div>
          <div>
            <h3 class="resume-entry__title">${escapeHtml(item.company)}</h3>
            <p class="resume-entry__role">${escapeHtml(item.position)}${team}</p>
            ${summary}
            ${list}
            ${tags}
            ${link}
          </div>
        </div>`;
    })
    .join('');
}

function educationHtml() {
  return resume.education
    .map(
      (item) => `
        <div class="resume-entry">
          <div class="resume-entry__period">${escapeHtml(item.year)}</div>
          <div>
            <h3 class="resume-entry__title">${escapeHtml(item.institution)}${item.city ? `, ${escapeHtml(item.city)}` : ''}</h3>
            <p class="resume-entry__role">${escapeHtml(item.level)}</p>
            ${item.program ? `<p class="resume-entry__summary">${escapeHtml(item.program)}</p>` : ''}
          </div>
        </div>`
    )
    .join('');
}

function coursesHtml() {
  return `
    <ul class="resume-simple-list">
      ${resume.courses
        .map(
          (c) => `
            <li>
              <span class="year">${escapeHtml(c.year)}</span>
              ${escapeHtml(c.name)}${c.org ? ` — ${escapeHtml(c.org)}` : ''}
            </li>`
        )
        .join('')}
    </ul>`;
}

function skillsHtml() {
  const languages = resume.languages
    .map((l) => `<span><strong>${escapeHtml(l.language)}</strong> — ${escapeHtml(l.level)}</span>`)
    .join('');

  const groups = resume.skills
    .map(
      (group) => `
        <div style="margin-top:14px">
          <div class="resume-entry__role" style="margin-bottom:8px">${escapeHtml(group.group)}</div>
          <div class="chips">
            ${group.items.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join('')}
          </div>
        </div>`
    )
    .join('');

  return `
    <div class="resume-lang"><strong>Знание языков:</strong> ${languages}</div>
    ${groups}`;
}

function resumeHtml() {
  const p = resume.personal;
  const d = resume.desired;
  const fullName = `${p.lastName} ${p.firstName} ${p.middleName}`;
  const total = totalExperienceLabel(resume.experience);

  const describedFields = [
    ['Специализации', d.specializations.join(', ')],
    ['Тип занятости', d.employment.join(', ')],
    ['Формат работы', d.workFormat],
    ['Желательное время в пути до работы', d.travelTime],
    d.salary ? ['Желаемая зарплата', d.salary] : null,
  ].filter(Boolean);

  return `
    <header class="resume-head">
      <div>
        <h1 class="resume-name">${escapeHtml(fullName)}</h1>
        <p class="resume-meta">${escapeHtml(personalLine(p))}</p>
        <p class="resume-meta">Проживает: ${escapeHtml(p.city)} · Гражданство: ${escapeHtml(p.citizenship)}, разрешение на работу: ${escapeHtml(p.workPermit)}</p>
        <p class="resume-meta">${escapeHtml(p.relocation)} · ${escapeHtml(p.businessTrips)}</p>
        <div class="resume-contacts">${contactsHtml()}</div>
      </div>
      <div class="resume-photo">
        <img src="${escapeHtml(p.photo)}" alt="Фото: ${escapeHtml(fullName)}">
      </div>
    </header>

    <section class="resume-block">
      <h2 class="resume-h2">Желаемая должность и зарплата</h2>
      <p class="resume-position">${escapeHtml(d.position)}</p>
      <dl class="resume-kv">
        ${describedFields
          .map(
            ([key, value]) => `
              <div><dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd></div>`
          )
          .join('')}
      </dl>
    </section>

    <section class="resume-block">
      <h2 class="resume-h2">Опыт работы — ${escapeHtml(total)}</h2>
      ${experienceHtml()}
    </section>

    <section class="resume-block">
      <h2 class="resume-h2">Образование</h2>
      ${educationHtml()}
    </section>

    <section class="resume-block">
      <h2 class="resume-h2">Повышение квалификации, курсы</h2>
      ${coursesHtml()}
    </section>

    <section class="resume-block">
      <h2 class="resume-h2">Навыки</h2>
      ${skillsHtml()}
    </section>

    <section class="resume-block">
      <h2 class="resume-h2">Сертификаты</h2>
      <ul class="resume-simple-list">
        ${resume.certificates.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
      </ul>
    </section>

    <section class="resume-block">
      <h2 class="resume-h2">Рекомендации</h2>
      <ul class="resume-simple-list">
        ${resume.recommendations
          .map(
            (r) => `
              <li>
                ${escapeHtml(r.company)} — ${escapeHtml(r.name)}, ${escapeHtml(r.role)}
              </li>`
          )
          .join('')}
      </ul>
    </section>

    <section class="resume-block">
      <h2 class="resume-h2">Дополнительная информация</h2>
      ${resume.about.map((paragraph) => `<p class="resume-entry__summary">${escapeHtml(paragraph)}</p>`).join('')}
    </section>

    <p class="resume-note">Резюме обновлено ${escapeHtml(formatUpdated(resume.meta.updated))}</p>`;
}

function init() {
  const root = document.getElementById('resume-root');
  if (root) root.innerHTML = resumeHtml();

  const printBtn = document.getElementById('print-resume');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  // При печати подставляем имя файла по умолчанию
  window.addEventListener('beforeprint', () => {
    window.__resumeTitle = document.title;
    document.title = resume.meta.pdfName || document.title;
  });
  window.addEventListener('afterprint', () => {
    if (window.__resumeTitle) document.title = window.__resumeTitle;
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
})();
