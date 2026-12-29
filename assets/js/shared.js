// Общие утилиты для главной и страницы резюме.
// Классический скрипт (не модуль), чтобы страницы открывались и через file://.

(function () {
  'use strict';


const MONTHS = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

const MONTHS_GEN = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function pluralize(n, forms) {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return forms[0];
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return forms[1];
  return forms[2];
}

function parseMonth(value) {
  if (!value) return null;
  const [year, month] = value.split('-').map(Number);
  return { year, month };
}

function nowMonth() {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}

// Период в стиле hh.ru: «Декабрь 2024 — настоящее время»
function formatPeriod(from, to) {
  const start = parseMonth(from);
  const startLabel = start ? `${MONTHS[start.month - 1]} ${start.year}` : '';
  if (!to) return `${startLabel} — настоящее время`;
  const end = parseMonth(to);
  return `${startLabel} — ${MONTHS[end.month - 1]} ${end.year}`;
}

// Полных лет на дату birthDate (YYYY-MM-DD)
function ageFromBirth(birthDate, now = new Date()) {
  const [year, month, day] = birthDate.split('-').map(Number);
  let age = now.getFullYear() - year;
  const beforeBirthday =
    now.getMonth() + 1 < month ||
    (now.getMonth() + 1 === month && now.getDate() < day);
  if (beforeBirthday) age -= 1;
  return age;
}

// «Мужчина, 23 года, родился 4 декабря 2003»
function personalLine(personal) {
  const age = ageFromBirth(personal.birthDate);
  const [year, month, day] = personal.birthDate.split('-').map(Number);
  const born = `${day} ${MONTHS_GEN[month - 1]} ${year}`;
  const who = personal.gender === 'Женщина' ? 'Женщина' : 'Мужчина';
  return `${who}, ${age} ${pluralize(age, ['год', 'года', 'лет'])}, родился ${born}`;
}

// Стаж: объединяем пересекающиеся интервалы месяцев (включительно).
function totalExperienceMonths(experience, now = new Date()) {
  const current = { year: now.getFullYear(), month: now.getMonth() + 1 };
  const intervals = experience
    .map((item) => {
      const from = parseMonth(item.from);
      const to = item.to ? parseMonth(item.to) : current;
      if (!from || !to) return null;
      const start = from.year * 12 + (from.month - 1);
      const end = to.year * 12 + (to.month - 1);
      if (end < start) return null;
      return [start, end];
    })
    .filter(Boolean)
    .sort((a, b) => a[0] - b[0]);

  if (!intervals.length) return 0;

  const merged = [intervals[0].slice()];
  for (const [start, end] of intervals.slice(1)) {
    const last = merged[merged.length - 1];
    if (start <= last[1] + 1) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }
  return merged.reduce((sum, [start, end]) => sum + (end - start + 1), 0);
}

function totalExperienceLabel(experience, now = new Date()) {
  const total = totalExperienceMonths(experience, now);
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [];
  if (years) parts.push(`${years} ${pluralize(years, ['год', 'года', 'лет'])}`);
  if (months) parts.push(`${months} ${pluralize(months, ['месяц', 'месяца', 'месяцев'])}`);
  return parts.join(' ') || 'менее месяца';
}

function formatUpdated(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  return `${day} ${MONTHS_GEN[month - 1]} ${year}`;
}

  window.PortfolioShared = {
    escapeHtml,
    pluralize,
    parseMonth,
    formatPeriod,
    ageFromBirth,
    personalLine,
    totalExperienceMonths,
    totalExperienceLabel,
    formatUpdated,
  };
})();
