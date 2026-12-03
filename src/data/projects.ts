import type { ProjectMetadata } from "../types/project";

export const projectMetadata: ProjectMetadata[] = [
  {
    slug: "thermo-spec",
    title: "ThermoSpec",
    description:
      "B2B-веб-приложение для импорта, нормализации, поиска и сравнения данных из каталогов инженерного оборудования.",
    specializations: {
      frontend: 1,
      fullstack: 1,
      "ai-integrations": 1,
    },
    stack: [
      {
        label: "Frontend",
        items: [
          "React",
          "TypeScript",
          "Vite",
          "Tailwind CSS",
          "HeroUI",
          "Zustand",
          "TanStack Query",
          "@dnd-kit",
        ],
      },
      {
        label: "Backend",
        items: ["Node.js", "Express", "TypeScript", "Zod"],
      },
      {
        label: "Data",
        items: ["PostgreSQL", "Prisma ORM", "Yandex Object Storage"],
      },
      {
        label: "Integrations",
        items: ["OpenAI SDK", "AWS SDK (S3)"],
      },
    ],
    featuredStack: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "OpenAI SDK",
    ],
    links: [
      {
        type: "repository",
        label: "Исходный код",
        url: "https://github.com/joat21/ThermoSpec",
      },
      {
        type: "video",
        label: "Видео демонстрации",
        url: "https://drive.google.com/file/d/1T_Zrrj7XZh7SwN1jCgMlrryyAkieclwN/view?usp=drive_link",
      },
    ],
    thumbnail: "/images/projects/thermo-spec/thumbnail.webp",
    gallery: [
      {
        src: "/images/projects/thermo-spec/data-selection.webp",
        alt: "Выбор области данных для импорта из Excel",
        caption: "Выбор области данных для импорта из Excel",
      },
      {
        src: "/images/projects/thermo-spec/excel-import-mapping.webp",
        alt: "Массовый импорт данных из Excel",
        caption: "Массовый импорт данных из Excel",
      },
      {
        src: "/images/projects/thermo-spec/single-import.webp",
        alt: "Единичный импорт данных из PDF и Word",
        caption: "Единичный импорт данных из PDF и Word",
      },
      {
        src: "/images/projects/thermo-spec/search.webp",
        alt: "Поиск оборудования",
        caption: "Поиск оборудования",
      },
      {
        src: "/images/projects/thermo-spec/comparison.webp",
        alt: "Сравнение оборудования",
        caption: "Сравнение оборудования",
      },
      {
        src: "/images/projects/thermo-spec/project.webp",
        alt: "Управление проектами",
        caption: "Управление проектами",
      },
      {
        src: "/images/projects/thermo-spec/attributes.webp",
        alt: "Управление атрибутами каталога",
        caption: "Управление атрибутами каталога",
      },
    ],
    homeOrder: 1,
  },
  {
    slug: "service-desk",
    title: "ServiceDesk",
    description:
      "Корпоративный портал для автоматизации внутренних обращений сотрудников компании: создание заявок, маршрутизация исполнителям, контроль сроков и администрирование системы.",
    specializations: {
      frontend: 2,
    },
    stack: ["React", "TypeScript", "TanStack Query", "Tailwind CSS", "HeroUI"],
    featuredStack: ["React", "TypeScript", "TanStack Query", "HeroUI"],
    links: [
      {
        type: "repository",
        label: "Исходный код",
        url: "https://github.com/joat21/ServiceDesk",
      },
    ],
    thumbnail: "/images/projects/service-desk/thumbnail.webp",
    gallery: [
      {
        src: "/images/projects/service-desk/create-ticket.webp",
        alt: "Форма создания заявки",
        caption: "Создание заявки",
      },
      {
        src: "/images/projects/service-desk/employee-tickets.webp",
        alt: "Список заявок сотрудника",
        caption: "Список заявок сотрудника",
      },
      {
        src: "/images/projects/service-desk/completed-ticket-details.webp",
        alt: "Карточка заявки для сотрудника",
        caption: "Карточка заявки для сотрудника",
      },
      {
        src: "/images/projects/service-desk/performer-tickets.webp",
        alt: "Список заявок исполнителя",
        caption: "Список заявок исполнителя",
      },
      {
        src: "/images/projects/service-desk/performer-ticket.webp",
        alt: "Детальная карточка заявки для исполнителя",
        caption: "Детальная карточка заявки для исполнителя",
      },
      {
        src: "/images/projects/service-desk/performers.webp",
        alt: "Назначение исполнителей",
        caption: "Назначение исполнителей",
      },
      {
        src: "/images/projects/service-desk/admin-tickets.webp",
        alt: "Ручная маршрутизация заявок",
        caption: "Ручная маршрутизация заявок",
      },
      {
        src: "/images/projects/service-desk/admins.webp",
        alt: "Назначение региональных администраторов",
        caption: "Назначение региональных администраторов",
      },
      {
        src: "/images/projects/service-desk/categories.webp",
        alt: "Управление категориями и SLA",
        caption: "Управление категориями и SLA",
      },
    ],
    homeOrder: 2,
  },
  {
    slug: "alfa-telecom",
    title: "Альфа-Телеком",
    description:
      "Веб-приложение для оператора сотовой связи: личный кабинет абонента и административная панель управления тарифами, услугами и клиентскими данными.",
    specializations: {
      frontend: 4,
    },
    stack: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "Formik",
      "Yup",
      "Ant Design",
      "SCSS",
    ],
    featuredStack: ["React", "TypeScript", "Redux Toolkit", "Ant Design"],
    links: [
      {
        type: "repository",
        label: "Исходный код",
        url: "https://github.com/joat21/AlfaTelecom",
      },
      {
        type: "demo",
        label: "Демоверсия (mock API)",
        url: "https://alpha-telecom.vercel.app",
      },
    ],
    thumbnail: "/images/projects/alfa-telecom/thumbnail.webp",
    gallery: [
      {
        src: "/images/projects/alfa-telecom/catalog.webp",
        alt: "Каталог тарифов",
        caption: "Каталог тарифов",
      },
      {
        src: "/images/projects/alfa-telecom/tariff.webp",
        alt: "Страница тарифа",
        caption: "Страница тарифа",
      },
      {
        src: "/images/projects/alfa-telecom/tariff-constructor.webp",
        alt: "Конструктор тарифов в личном кабинете",
        caption: "Конструктор тарифов (клиент)",
      },
      {
        src: "/images/projects/alfa-telecom/change-tariff.webp",
        alt: "Смена тарифа",
        caption: "Смена тарифа",
      },
      {
        src: "/images/projects/alfa-telecom/cart.webp",
        alt: "Корзина",
        caption: "Корзина",
      },
      {
        src: "/images/projects/alfa-telecom/admin-tariffs.webp",
        alt: "Управление тарифами в административной панели",
        caption: "Управление тарифами",
      },
      {
        src: "/images/projects/alfa-telecom/admin-tariff-constructor.webp",
        alt: "Конструктор тарифов в административной панели",
        caption: "Конструктор тарифов (админ)",
      },
    ],
  },
  {
    slug: "pizza-shop",
    title: "PizzaShop",
    description:
      "Интернет-магазин пиццы с каталогом, фильтрацией и сортировкой, корзиной, оформлением заказов и личным кабинетом пользователя.",
    specializations: {
      frontend: 3,
      fullstack: 2,
    },
    stack: [
      {
        label: "Frontend",
        items: [
          "React",
          "TypeScript",
          "Vite",
          "Tailwind CSS",
          "Zustand",
          "TanStack Query",
          "React Hook Form",
          "Zod",
        ],
      },
      {
        label: "Backend",
        items: ["Node.js", "Express", "TypeScript"],
      },
      {
        label: "Data",
        items: ["PostgreSQL", "Prisma ORM"],
      },
      {
        label: "Auth",
        items: ["OAuth (Google, GitHub)", "JWT"],
      },
    ],

    featuredStack: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma ORM",
    ],
    links: [
      {
        type: "repository",
        label: "Frontend",
        url: "https://github.com/joat21/PizzaShop",
      },
      {
        type: "repository",
        label: "Backend",
        url: "https://github.com/joat21/PizzaShop-Backend",
      },
      {
        type: "demo",
        label: "Демоверсия",
        url: "https://react-pizza.website.yandexcloud.net/",
      },
    ],
    thumbnail: "/images/projects/pizza-shop/thumbnail.webp",
    gallery: [
      {
        src: "/images/projects/pizza-shop/catalog.webp",
        alt: "Каталог пиццы",
        caption: "Каталог",
      },
      {
        src: "/images/projects/pizza-shop/pizza.webp",
        alt: "Страница товара",
        caption: "Страница товара",
      },
      {
        src: "/images/projects/pizza-shop/cart.webp",
        alt: "Корзина",
        caption: "Корзина",
      },
      {
        src: "/images/projects/pizza-shop/order.webp",
        alt: "Оформление заказа",
        caption: "Оформление заказа",
      },
      {
        src: "/images/projects/pizza-shop/profile.webp",
        alt: "Личный кабинет пользователя",
        caption: "Личный кабинет",
      },
    ],
    homeOrder: 3,
  },
  {
    slug: "stop-list",
    title: "Стоп-лист смены",
    description:
      "Сервис для управления стоп-листом блюд: фиксация причины и срока недоступности, просмотр активных позиций и истории изменений.",
    specializations: {
      fullstack: 3,
    },
    stack: [
      {
        label: "Frontend",
        items: ["React", "TypeScript", "Vite"],
      },
      {
        label: "Backend",
        items: ["Node.js", "Express", "TypeScript"],
      },
      {
        label: "Data",
        items: ["SQLite", "Prisma ORM"],
      },
      {
        label: "Testing",
        items: ["Vitest"],
      },
    ],
    featuredStack: ["React", "TypeScript", "Node.js", "SQLite"],
    links: [
      {
        type: "repository",
        label: "Исходный код",
        url: "https://github.com/joat21/Stop-List",
      },
      {
        type: "demo",
        label: "Предпросмотр (Vercel)",
        url: "https://client-beta-swart-60.vercel.app/",
      },
    ],
    thumbnail: "/images/projects/stop-list/thumbnail.webp",
    gallery: [
      {
        src: "/images/projects/stop-list/stop-list.webp",
        alt: "Стоп-лист блюд",
        caption: "Стоп-лист блюд",
      },
    ],
  },
  {
    slug: "connect4",
    title: "Connect 4",
    description:
      "Веб-версия игры «4 в ряд» с настройкой оформления, статистикой партий и возможностью просматривать повторы сыгранных игр.",
    specializations: {
      frontend: 5,
    },
    stack: [
      {
        label: "Frontend",
        items: ["React", "TypeScript"],
      },
    ],
    featuredStack: [],
    links: [
      {
        type: "repository",
        label: "Исходный код",
        url: "https://github.com/joat21/Connect4",
      },
    ],
    thumbnail: "/images/projects/connect4/thumbnail.webp",
    gallery: [
      {
        src: "/images/projects/connect4/game-board.webp",
        alt: "Игровое поле",
        caption: "Игровое поле",
      },
      {
        src: "/images/projects/connect4/completed-game.webp",
        alt: "Завершенная партия",
        caption: "Завершенная партия",
      },
      {
        src: "/images/projects/connect4/theme-settings.webp",
        alt: "Выбор темы и цветов фишек",
        caption: "Выбор темы и цветов фишек",
      },
      {
        src: "/images/projects/connect4/game-sessions-history.webp",
        alt: "История партий",
        caption: "История партий",
      },
      {
        src: "/images/projects/connect4/game-replay.webp",
        alt: "Просмотр повтора партии",
        caption: "Просмотр повтора партии",
      },
    ],
  },
];
