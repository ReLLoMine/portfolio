// Конфиг резюме. Поля — как в анкете hh.ru.
// Именно из этого файла собираются страница resume.html и блок «Опыт» на главной.
// Правь данные здесь — вёрстка обновится сама.

window.RESUME_DATA = {
  meta: {
    updated: '2026-12-30',
    title: 'Лещенко Вячеслав — DevOps / Platform Engineer',
    pdfName: 'Резюме_Лещенко_Вячеслав.pdf',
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
      company: 'Яндекс',
      position: 'Стажёр-инженер',
      team: 'Video Platform DevOps',
      from: '2026-10',
      to: '2026-12',
      location: 'Москва, офис',
      url: 'https://yandex.ru',
      summary: 'Стажировка в команде Video Platform DevOps (Москва, 40 ч/нед): эксплуатация и поддержка инфраструктуры видеоплатформы по стандартным практикам DevOps/SRE.',
      highlights: [
        'Эксплуатация и поддержка Linux-серверов и сетевой инфраструктуры: диагностика, конфигурирование, устранение неполадок.',
        'Автоматизация рутинных задач и процессов доставки: скрипты (Bash/Python), CI/CD, Git.',
        'Работа с контейнерами и оркестрацией (Docker/Kubernetes): деплой, конфигурация, отладка сервисов.',
        'Мониторинг и алертинг, работа с логами, участие в разборе инцидентов.',
      ],
      tags: ['Linux', 'CI/CD', 'Docker', 'Kubernetes', 'Мониторинг', 'Bash', 'Git'],
    },
    {
      company: 'OKD Single Node · Bare Metal',
      position: 'DevOps Engineer / Platform Engineer',
      from: '2024-12',
      to: null,
      url: null,
      summary: 'Развёртывание и администрирование односерверного кластера OKD (OpenShift Origin) на физической инфраструктуре для CI/CD, тестирования и автоматизации доставки приложений.',
      highlights: [
        'Развернул кластер OKD (OpenShift) Single Node Bare Metal.',
        'Гибридное хранилище: HostPath Provisioner для ВМ, NFS-сервер в Pod + NFS CSI Driver для общих сетевых хранилищ, LVM CSI Driver на отдельных физических дисках.',
        'cert-manager (Let’s Encrypt) и интеграция TLS-сертификатов с OpenShift Routes через оператор openshift-routes.',
        'CI/CD на Tekton: собственный task для Git over SSH, несколько производственных пайплайнов, 3 пайплайна по вебхуку pull_request: closed.',
        'Вебхук-сервис на Go для обработки алертов и уведомлений в Telegram.',
        'Безопасность и права доступа (SCC, RBAC) для кастомных приложений и пайплайнов.',
        'Отладка ОС и платформы: восстановление NetworkManager через rescue, зависшие операторы OpenShift Pipelines из-за finalizers, несовместимость PostgreSQL с nfs-csi.',
      ],
      tags: ['OKD / OpenShift', 'Kubernetes', 'Tekton', 'NFS CSI', 'LVM CSI', 'cert-manager', 'Go'],
    },
    {
      company: 'Ренессанс Кредит',
      position: 'Стажёр отдела микросервисной платформы и Unix-систем',
      from: '2024-06',
      to: '2024-08',
      location: 'Россия',
      url: 'https://www.rencredit.ru',
      summary: 'Задачи по развёртыванию распределённого хранилища данных (SDS) на основе Ceph.',
      highlights: [
        'Пилотирование и тестирование Ceph SDS в виртуальной инфраструктуре.',
        'Подготовка решения для дальнейшего применения в микросервисной платформе OpenShift.',
      ],
      tags: ['Ceph', 'OpenShift', 'Linux'],
    },
    {
      company: 'SolidMedia · фриланс',
      position: 'Системный администратор',
      from: '2018-08',
      to: '2020-06',
      url: null,
      summary: 'Планирование облачной инфраструктуры компании SolidMedia.',
      highlights: [
        'Сайзинг и аренда вычислительных мощностей.',
        'Безопасное подключение удалённых сотрудников через VPN.',
        'Развёртывание инфраструктуры виртуализации Proxmox и VDI.',
        'Развёртывание и конфигурирование сервера БД MSSQL 2016.',
        'Регламентное сопровождение: управление ресурсами, мониторинг, резервное копирование.',
      ],
      tags: ['Proxmox', 'VPN', 'MSSQL', 'VDI'],
    },
    {
      company: 'ООО «Д-Вайс» · фриланс',
      position: 'Программист-разработчик',
      from: '2019-06',
      to: '2020-02',
      url: null,
      summary: 'Создание автоматической системы оповещения сотрудников в корпоративном Telegram-канале.',
      highlights: [
        'Система разработана, протестирована и введена в эксплуатацию по ТЗ заказчика.',
        'Деплой на виртуальном сервере облачного провайдера.',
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
      company: 'Ренессанс Кредит',
      name: 'Алентов Антон Сергеевич',
      role: 'Руководитель отдела микросервисной платформы и Unix-систем',
    },
  ],

  about: [
    'Окончил МИРЭА по специальности «Программная инженерия» (Москва, 2026). Получил диплом о профессиональной переподготовке по программе «Технологии DevOps» в МИРЭА.',
    'Интересуюсь ИТ с 2018 года: администрирование микросервисных платформ, системное администрирование облачной инфраструктуры, Telegram-оповещения, программа для управления блоком питания на STM32, домашний Discord-бот для модерирования сервера.',
    'В 2018–2021 годах проходил обучение в «Московской школе программистов». В 2024 году прошёл курс «ОСНОВЫ Deckhouse Kubernetes Platform». Планирую развиваться в направлении разработки и DevOps.',
  ],
};
