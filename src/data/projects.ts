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
          "React 19",
          "TypeScript",
          "Vite",
          "Tailwind CSS v4",
          "HeroUI",
          "Lucide React",
          "@dnd-kit",
          "Zustand",
          "TanStack Query",
        ],
      },
      {
        label: "Backend",
        items: [
          "Node.js",
          "Express 5",
          "TypeScript",
          "PostgreSQL",
          "Prisma ORM",
        ],
      },
      {
        label: "AI и интеграции",
        items: ["OpenAI SDK", "AWS S3 SDK"],
      },
      {
        label: "Хранение файлов",
        items: ["Yandex Object Storage", "S3-compatible API"],
      },
    ],
    featuredStack: [],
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
    thumbnail: "/images/projects/thermospec/data-selection.png",
    gallery: [
      {
        src: "/images/projects/thermospec/data-selection.png",
        alt: "Выбор области данных для импорта из Excel",
        caption: "Выбор области данных для импорта из Excel",
      },
      {
        src: "/images/projects/thermospec/excel-import-mapping.png",
        alt: "Массовый импорт данных из Excel",
        caption: "Массовый импорт данных из Excel",
      },
      {
        src: "/images/projects/thermospec/single-import.png",
        alt: "Единичный импорт данных из PDF и Word",
        caption: "Единичный импорт данных из PDF и Word",
      },
      {
        src: "/images/projects/thermospec/search.png",
        alt: "Поиск оборудования",
        caption: "Поиск оборудования",
      },
      {
        src: "/images/projects/thermospec/comparison.png",
        alt: "Сравнение оборудования",
        caption: "Сравнение оборудования",
      },
      {
        src: "/images/projects/thermospec/project-management.png",
        alt: "Управление проектами",
        caption: "Управление проектами",
      },
      {
        src: "/images/projects/thermospec/attributes.png",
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
    stack: [
      {
        label: "Frontend",
        items: [
          "React",
          "TypeScript",
          "TanStack Query",
          "Tailwind CSS",
          "HeroUI",
        ],
      },
    ],
    featuredStack: [],
    links: [
      {
        type: "repository",
        label: "Исходный код",
        url: "https://github.com/joat21/ServiceDesk",
      },
    ],
    thumbnail: "/images/projects/servicedesk/create-ticket.png",
    gallery: [
      {
        src: "/images/projects/servicedesk/create-ticket.png",
        alt: "Форма создания заявки",
        caption: "Создание заявки",
      },
      {
        src: "/images/projects/servicedesk/employee-tickets.png",
        alt: "Список заявок сотрудника",
        caption: "Список заявок сотрудника",
      },
      {
        src: "/images/projects/servicedesk/completed-ticket-details.png",
        alt: "Карточка заявки для сотрудника",
        caption: "Карточка заявки для сотрудника",
      },
      {
        src: "/images/projects/servicedesk/performer-tickets.png",
        alt: "Список заявок исполнителя",
        caption: "Список заявок исполнителя",
      },
      {
        src: "/images/projects/servicedesk/performer-ticket.png",
        alt: "Детальная карточка заявки для исполнителя",
        caption: "Детальная карточка заявки для исполнителя",
      },
      {
        src: "/images/projects/servicedesk/performers.png",
        alt: "Назначение исполнителей",
        caption: "Назначение исполнителей",
      },
      {
        src: "/images/projects/servicedesk/admin-tickets.png",
        alt: "Ручная маршрутизация заявок",
        caption: "Ручная маршрутизация заявок",
      },
      {
        src: "/images/projects/servicedesk/admins.png",
        alt: "Назначение региональных администраторов",
        caption: "Назначение региональных администраторов",
      },
      {
        src: "/images/projects/servicedesk/categories.png",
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
      {
        label: "Frontend",
        items: [
          "React",
          "TypeScript",
          "Redux Toolkit",
          "RTK Query",
          "Formik",
          "Yup",
          "Ant Design",
          "SCSS",
        ],
      },
    ],
    featuredStack: [],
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
    thumbnail: "/images/projects/alfatelecom/catalog.png",
    gallery: [
      {
        src: "/images/projects/alfatelecom/catalog.png",
        alt: "Каталог тарифов",
        caption: "Каталог тарифов",
      },
      {
        src: "/images/projects/alfatelecom/tariff.png",
        alt: "Страница тарифа",
        caption: "Страница тарифа",
      },
      {
        src: "/images/projects/alfatelecom/tariff-constructor.png",
        alt: "Конструктор тарифов в личном кабинете",
        caption: "Конструктор тарифов (клиент)",
      },
      {
        src: "/images/projects/alfatelecom/change-tariff.png",
        alt: "Смена тарифа",
        caption: "Смена тарифа",
      },
      {
        src: "/images/projects/alfatelecom/cart.png",
        alt: "Корзина",
        caption: "Корзина",
      },
      {
        src: "/images/projects/alfatelecom/admin-tariffs.png",
        alt: "Управление тарифами в административной панели",
        caption: "Управление тарифами",
      },
      {
        src: "/images/projects/alfatelecom/admin-tariff-constructor.png",
        alt: "Конструктор тарифов в административной панели",
        caption: "Конструктор тарифов (админ)",
      },
    ],
  },
  {
    slug: "pizza-shop",
    title: "PizzaShop",
    description:
      "Fullstack-интернет-магазин пиццы с каталогом, фильтрацией и сортировкой, корзиной, оформлением заказов и личным кабинетом пользователя.",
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
          "Zustand",
          "TanStack Query",
          "React Hook Form",
          "Zod",
          "Tailwind CSS",
        ],
      },
      {
        label: "Backend",
        items: ["Node.js", "Express", "TypeScript"],
      },
      {
        label: "База данных и ORM",
        items: ["PostgreSQL", "Prisma ORM"],
      },
      {
        label: "Авторизация и валидация",
        items: ["OAuth (Google, GitHub)", "JWT", "Zod"],
      },
    ],
    featuredStack: [],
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
    // Имена назначения. При копировании скриншотов из repo-images переименуй файлы соответственно.
    thumbnail: "/images/projects/pizzashop/catalog.webp",
    gallery: [
      {
        src: "/images/projects/pizzashop/catalog.webp",
        alt: "Каталог пиццы",
        caption: "Каталог",
      },
      {
        src: "/images/projects/pizzashop/product.webp",
        alt: "Страница товара",
        caption: "Страница товара",
      },
      {
        src: "/images/projects/pizzashop/cart.webp",
        alt: "Корзина",
        caption: "Корзина",
      },
      {
        src: "/images/projects/pizzashop/checkout.webp",
        alt: "Оформление заказа",
        caption: "Оформление заказа",
      },
      {
        src: "/images/projects/pizzashop/account.webp",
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
      "Fullstack-сервис для управления стоп-листом блюд: фиксация причины и срока недоступности, просмотр активных позиций и истории изменений.",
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
        label: "База данных и ORM",
        items: ["SQLite", "Prisma ORM"],
      },
    ],
    featuredStack: [],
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
    // Галерея будет добавлена после подготовки скриншотов.
    gallery: [],
  },
];
