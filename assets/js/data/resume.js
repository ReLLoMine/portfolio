// Конфиг резюме. Поля — как в анкете hh.ru.
// Именно из этого файла собираются страница resume.html и блок «Опыт» на главной.
// Правь данные здесь — вёрстка обновится сама.
//
// NDA-фильтр: работодатели и внутренние команды/задачи обобщены в публичных текстах.
// Точные названия и детали, которые можно вернуть после подтверждения, см. в отчёте.

window.RESUME_DATA = {
  meta: {
    updated: '2026-12-30',
    title: 'Лещенко Вячеслав — DevOps / Platform Engineer',
    pdfName: 'Vyacheslav_Leshchenko_Resume.pdf',
  },

  personal: {
    lastName: 'Лещенко',
    firstName: 'Вячеслав',
    middleName: 'Романович',
    birthDate: '2003-12-04',
    gender: 'Мужчина',
    city: 'Москва',
    citizenship: 'Россия',
    workPermit: 'Россия',
    relocation: 'Не готов к переезду',
    businessTrips: 'Не готов к командировкам',
    photo: 'assets/img/me.webp',
  },

  contacts: [
    { label: '+7 (967) 304-03-30', href: 'tel:+79673040330', note: 'Телефон' },
    { label: 'slaval.125.sl@gmail.com', href: 'mailto:slaval.125.sl@gmail.com', note: 'Предпочитаемый способ связи' },
    { label: 'github.com/ReLLoMine', href: 'https://github.com/ReLLoMine', note: 'GitHub' },
    { label: 'rellomine.github.io/portfolio', href: 'https://rellomine.github.io/portfolio/', note: 'Портфолио' },
    { label: 't.me/rellomine', href: 'https://t.me/rellomine', note: 'Telegram' },
    { label: 'vk.com/rellomine', href: 'https://vk.com/rellomine', note: 'VK' },
    { label: 'x.com/rellomine1', href: 'https://x.com/rellomine1', note: 'X (Twitter)' },
  ],

  desired: {
    position: 'DevOps / Platform Engineer',
    specializations: ['DevOps-инженер', 'Platform Engineer'],
    employment: ['Полная занятость', 'Частичная занятость', 'Проектная работа', 'Стажировка'],
    workFormat: 'Удалённо',
    travelTime: 'Не имеет значения',
    salary: null,
  },

  experience: [
    {
      // Обобщено под NDA: работодатель, команда и продукт не раскрываются.
      company: 'Крупная IT-компания',
      position: 'Стажёр-инженер (DevOps)',
      from: '2026-10',
      to: null,
      location: 'Москва',
      url: null,
      summary: 'Стажировка DevOps-инженером в крупной IT-компании.',
      highlights: [],
      tags: ['DevOps', 'Linux', 'Platform Engineering'],
    },
    {
      // Личный проект (homelab), не связан с работодателем.
      company: 'OKD Single Node · личный проект',
      position: 'DevOps Engineer / Platform Engineer',
      from: '2024-12',
      to: null,
      url: null,
      summary: 'Развернул и сопровождаю односерверный кластер OKD (OpenShift) на физическом железе для CI/CD, тестирования и доставки приложений.',
      highlights: [
        'Развернул кластер OKD (OpenShift) в конфигурации Single Node на физическом сервере.',
        'Настроил гибридное хранилище: HostPath для ВМ, NFS-сервер в кластере с NFS CSI Driver и LVM CSI Driver на отдельных дисках.',
        'Автоматизировал выпуск TLS-сертификатов через cert-manager (Let’s Encrypt) и OpenShift Routes.',
        'Построил CI/CD на Tekton: собственный task для Git over SSH и пайплайны с запуском по вебхукам.',
        'Разработал вебхук-сервис на Go для обработки алертов и уведомлений в Telegram.',
        'Настроил разграничение прав (SCC, RBAC) для приложений и пайплайнов.',
        'Отлаживал кластер: восстановление сетевого стека, зависшие операторы Pipelines и несовместимость PVC с NFS CSI.',
      ],
      tags: ['OKD / OpenShift', 'Kubernetes', 'Tekton', 'NFS CSI', 'LVM CSI', 'cert-manager', 'Go'],
    },
    {
      // Обобщено под NDA: название банка и внутреннего подразделения не раскрываются.
      company: 'Крупный банк (финансовый сектор)',
      position: 'Стажёр, инфраструктурное подразделение',
      from: '2024-06',
      to: '2024-08',
      location: 'Россия',
      url: null,
      summary: 'Пилотирование и тестирование распределённого хранилища данных (SDS) на основе Ceph.',
      highlights: [
        'Тестировал Ceph SDS в виртуальной инфраструктуре.',
        'Оценивал применимость решения для контейнерной платформы OpenShift.',
      ],
      tags: ['Ceph', 'OpenShift', 'Linux'],
    },
    {
      // Старый опыт сокращён; название компании убрано.
      company: 'Фриланс / частная практика',
      position: 'Системный администратор',
      from: '2018-08',
      to: '2020-06',
      url: null,
      summary: 'Планирование и сопровождение облачной инфраструктуры, виртуализация и резервное копирование.',
      highlights: [
        'Подбирал вычислительные мощности и разворачивал инфраструктуру виртуализации Proxmox и VDI.',
        'Настраивал VPN для удалённых сотрудников и администрировал сервер БД MSSQL.',
        'Вёл регламентное сопровождение: мониторинг и резервное копирование.',
      ],
      tags: ['Proxmox', 'VPN', 'MSSQL', 'VDI'],
    },
    {
      // Старый опыт сокращён; название заказчика убрано.
      company: 'Фриланс',
      position: 'Программист-разработчик',
      from: '2019-06',
      to: '2020-02',
      url: null,
      summary: 'Автоматическая система оповещения сотрудников в корпоративном Telegram-канале.',
      highlights: [
        'Разработал и внедрил систему по ТЗ заказчика; развернул на облачном сервере.',
      ],
      tags: ['Python', 'Telegram'],
    },
  ],

  education: [
    {
      year: '2026',
      institution: 'МИРЭА — Российский технологический университет',
      city: 'Москва',
      program: 'Институт информационных технологий, Программная инженерия (разработка и дизайн компьютерных игр и мультимедийных приложений)',
      level: 'Высшее',
    },
    {
      year: '2022',
      institution: 'Школа №2103',
      city: 'Москва',
      program: '',
      level: 'Среднее',
    },
  ],

  courses: [
    {
      year: '2026',
      name: 'Диплом о профессиональной переподготовке «Технологии DevOps»',
      org: 'МИРЭА, Москва',
    },
    {
      year: '2024',
      name: 'Курс «ОСНОВЫ Deckhouse Kubernetes Platform»',
      org: '',
    },
    {
      year: '2021',
      name: 'Программист',
      org: 'ЧУ ДО «Московская школа программистов»',
    },
  ],

  languages: [
    { language: 'Русский', level: 'Родной' },
    { language: 'Английский', level: 'B2 — средне-продвинутый' },
  ],

  skills: [
    {
      group: 'Оркестрация и CI/CD',
      items: ['Kubernetes', 'OpenShift / OKD', 'Tekton', 'Docker', 'Podman', 'Git', 'CI/CD'],
    },
    {
      group: 'Языки',
      items: ['Go', 'Python', 'Bash', 'C++', 'C#', 'SQL'],
    },
    {
      group: 'ОС и инфраструктура',
      items: ['Linux: RHEL, Ubuntu, Debian, CentOS', 'Proxmox', 'Hyper-V', 'VirtualBox', 'Ansible', 'Prometheus', 'Grafana', 'SSH'],
    },
    {
      group: 'Хранилища и сеть',
      items: ['NFS CSI', 'LVM CSI', 'HostPath', 'Ceph (SDS)', 'Ethernet / OSI / TCP-IP'],
    },
    {
      group: 'Железо',
      items: ['STM32', 'ESP32', 'PMBus / SMBus'],
    },
  ],

  certificates: [
    'Курс «ОСНОВЫ Deckhouse Kubernetes Platform»',
    'Промышленный программист — ЧУ ДО «Московская школа программистов»',
    'Курс «Введение в базы данных»',
  ],

  recommendations: [
    {
      // Обобщено под NDA: компания и точное название отдела не раскрываются.
      company: 'Финансовая организация',
      name: 'Алентов Антон Сергеевич',
      role: 'Руководитель инфраструктурного подразделения',
    },
  ],

  about: [
    'Окончил МИРЭА по специальности «Программная инженерия» (Москва, 2026). Получил диплом о профессиональной переподготовке по программе «Технологии DevOps» в МИРЭА.',
    'Интересуюсь ИТ с 2018 года: администрирование Linux и облачной инфраструктуры, автоматизация процессов, Telegram-боты, встраиваемая разработка и домашние pet-проекты.',
    'В 2018–2021 годах проходил обучение в «Московской школе программистов». В 2024 году прошёл курс «ОСНОВЫ Deckhouse Kubernetes Platform». Планирую развиваться в направлении разработки и DevOps.',
  ],
};
