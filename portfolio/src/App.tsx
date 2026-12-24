import { useEffect, useRef, useState } from 'react'
import alyoshinaMonogram from './assets/alyoshina-monogram.webp'
import cadresDashboard from './assets/projects/cadresplus/dashboard.png'
import cadresLogin from './assets/projects/cadresplus/login.png'
import cadresEmployees from './assets/projects/cadresplus/employees.png'
import cadresEmployeeProfile from './assets/projects/cadresplus/employee-profile.png'
import cadresPayrollLeave from './assets/projects/cadresplus/payroll-leave.png'
import cadresEmploymentEvents from './assets/projects/cadresplus/employment-events.png'
import cadresReports from './assets/projects/cadresplus/reports.png'
import lavenderCatalog from './assets/projects/lavender-shop/catalog.png'
import lavenderProduct from './assets/projects/lavender-shop/product-detail.png'
import lavenderLogin from './assets/projects/lavender-shop/login.png'
import lavenderCart from './assets/projects/lavender-shop/cart.png'
import propertyListings from './assets/projects/immovable-property/listings.png'
import propertyHome from './assets/projects/immovable-property/homepage.png'
import propertyDetail from './assets/projects/immovable-property/detail.png'
import propertyCalculatorComments from './assets/projects/immovable-property/calculator-comments.png'
import propertyLogin from './assets/projects/immovable-property/login.png'
import propertyRealtorProfile from './assets/projects/immovable-property/realtor-profile.png'
import propertyMessages from './assets/projects/immovable-property/messages.png'
import './App.css'

type Language = 'en' | 'ru'
type ProjectId = 'cadres' | 'lavender' | 'property'

type Project = {
  id: ProjectId
  number: string
  name: string
  category: string
  description: string
  stack: string[]
  highlights: string[]
  note: string
}

type ProjectScreenshot = {
  src: string
  altEn: string
  altRu: string
  captionEn: string
  captionRu: string
}

const copy = {
  en: {
    pageTitle: 'ALYOSHINA — Thoughtful systems. Precise engineering.',
    pageDescription: 'Angelina Alyoshina — Full-Stack Developer, Backend-focused. Selected work in HR software, e-commerce and real-estate applications.',
    availability: 'SOFTWARE ENGINEERING · BACKEND-FOCUSED',
    navWork: 'Selected work',
    navAbout: 'About',
    navStack: 'Expertise',
    navContact: 'Contact',
    talk: 'Let’s talk',
    intro: 'I’m Angelina — a full-stack developer drawn to thoughtful architecture, reliable backends and digital products with a clear purpose.',
    heroNote: 'Kyrgyzstan · Full-stack development',
    explore: 'Explore selected work',
    github: 'GitHub profile',
    scroll: 'SCROLL TO EXPLORE',
    workEyebrow: 'A SELECTION OF BUILT SYSTEMS',
    workTitle: 'Selected work',
    workIntro: 'Three independent products. Different domains, one engineering mindset: make the complicated feel considered.',
    details: 'Explore project',
    private: 'Private source',
    overviewLabel: 'PROJECT OVERVIEW',
    screenshotsTitle: 'Interface snapshots',
    screenshotsHint: 'Original application screenshots',
    caseContext: 'PRODUCT CONTEXT',
    caseArchitecture: 'ARCHITECTURE & DELIVERY',
    caseEngineering: 'ENGINEERING FOCUS',
    previousProject: 'Previous project',
    nextProject: 'Next project',
    caseStudyLabel: 'CASE STUDY',
    demoDataTitle: 'Demonstration data',
    demoDataNotice: 'All names, email addresses, phone numbers, property details and records shown in these screenshots are fictional and used for demonstration purposes only.',
    workFootnote: 'Selected work · Fictional demo data · Source repositories are private',
    close: 'Close',
    overviewCta: 'The source repository is private. This overview describes the project without exposing its code or credentials.',
    approachEyebrow: 'HOW I THINK ABOUT SOFTWARE',
    approachTitle: 'Clarity is a feature.',
    approachIntro: 'Good engineering is not only about making something work. It is about making the system understandable, maintainable and dependable as it grows.',
    principles: [
      ['01', 'Understand the domain', 'Start with real workflows, constraints and the people who depend on the system.'],
      ['02', 'Design the boundaries', 'Keep responsibilities clear across APIs, business logic, persistence and interfaces.'],
      ['03', 'Build for change', 'Prefer explicit rules, meaningful tests and maintainable decisions over unnecessary complexity.'],
    ],
    expertiseEyebrow: 'TOOLS I WORK WITH',
    expertiseTitle: 'Engineering toolkit',
    expertiseIntro: 'A backend-centred full-stack toolkit for building web applications from data model to interface.',
    groups: [
      ['Backend', 'Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'REST APIs'],
      ['Frontend', 'React', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Thymeleaf'],
      ['Data & delivery', 'PostgreSQL', 'Flyway', 'Docker', 'Maven', 'Automated testing'],
    ],
    aboutEyebrow: 'A LITTLE ABOUT ME',
    aboutTitle: 'Engineering with intention.',
    aboutText: 'I’m Angelina Alyoshina, a full-stack developer focused on backend-oriented application development. I enjoy turning complex requirements into structured systems and paying attention to the details that make software dependable.',
    aboutProfile: 'View GitHub profile',
    aboutAside: 'Thoughtful systems.\nPrecise engineering.',
    contactEyebrow: 'HAVE A GOOD PROBLEM TO SOLVE?',
    contactTitle: 'Let’s build something meaningful.',
    contactText: 'For collaboration, opportunities or a conversation about engineering, find me on GitHub.',
    contactButton: 'Connect on GitHub',
    footerLine: 'Designed and built with intention.',
    top: 'Back to top',
    projectData: [
      {
        id: 'cadres' as const,
        number: '01',
        name: 'CadresPlus',
        category: 'HR MANAGEMENT PLATFORM',
        description: 'A multi-tenant HR management system for organizing people, employment workflows and operational records.',
        stack: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
        highlights: ['Organization and department structure', 'Employee lifecycle and employment events', 'Leave, absence and work schedules', 'Compensation, documents and reporting'],
        note: 'A domain-heavy SaaS project focused on clear organization boundaries, role-based access and structured HR workflows.',
      },
      {
        id: 'lavender' as const,
        number: '02',
        name: 'LavenderShop',
        category: 'E-COMMERCE APPLICATION',
        description: 'A full-stack cosmetics store with a product catalogue, shopping flow and account-based customer experience.',
        stack: ['Java 21', 'Spring Boot', 'React', 'JavaScript', 'PostgreSQL', 'Docker'],
        highlights: ['Product catalogue and image galleries', 'JWT authentication with USER and ADMIN roles', 'Shopping cart and order history', 'Reviews, ratings and customer profiles'],
        note: 'An end-to-end commerce application connecting a Spring backend, React interface and persistent product data.',
      },
      {
        id: 'property' as const,
        number: '03',
        name: 'ImmovableProperty',
        category: 'REAL ESTATE MARKETPLACE',
        description: 'A property marketplace connecting public listings, customer workspaces and realtor tools.',
        stack: ['Java 21', 'Spring Boot', 'Thymeleaf', 'PostgreSQL', 'Flyway', 'Docker'],
        highlights: ['Property catalogue, search and filtering', 'User and realtor workspaces', 'Requests, conversations and listing images', 'Realtor compensation and reporting'],
        note: 'A server-rendered marketplace with role-aware workflows, database migrations and managed file storage.',
      },
    ] as Project[],
  },
  ru: {
    pageTitle: 'ALYOSHINA — Продуманные системы. Точная инженерия.',
    pageDescription: 'Ангелина Алёшина — full-stack разработчик с фокусом на backend. Проекты в HR-системах, электронной коммерции и недвижимости.',
    availability: 'SOFTWARE ENGINEERING · BACKEND-FOCUSED',
    navWork: 'Проекты',
    navAbout: 'Обо мне',
    navStack: 'Экспертиза',
    navContact: 'Контакты',
    talk: 'Связаться',
    intro: 'Я Ангелина — full-stack разработчик. Мне близки продуманная архитектура, надёжная backend-логика и цифровые продукты с ясной целью.',
    heroNote: 'Кыргызстан · Full-stack разработка',
    explore: 'Посмотреть проекты',
    github: 'GitHub-профиль',
    scroll: 'ЛИСТАЙТЕ ДАЛЬШЕ',
    workEyebrow: 'ИЗБРАННЫЕ РАЗРАБОТАННЫЕ СИСТЕМЫ',
    workTitle: 'Выбранные проекты',
    workIntro: 'Три самостоятельных продукта. Разные предметные области, единый инженерный подход: делать сложное понятным и продуманным.',
    details: 'Подробнее о проекте',
    private: 'Приватный исходный код',
    overviewLabel: 'ОБЗОР ПРОЕКТА',
    screenshotsTitle: 'Интерфейс проекта',
    screenshotsHint: 'Оригинальные скриншоты приложения',
    caseContext: 'КОНТЕКСТ ПРОДУКТА',
    caseArchitecture: 'АРХИТЕКТУРА И ПОСТАВКА',
    caseEngineering: 'ИНЖЕНЕРНЫЙ ФОКУС',
    previousProject: 'Предыдущий проект',
    nextProject: 'Следующий проект',
    caseStudyLabel: 'КЕЙС ПРОЕКТА',
    demoDataTitle: 'Демонстрационные данные',
    demoDataNotice: 'Все имена, адреса электронной почты, номера телефонов, сведения об объектах недвижимости и записи на скриншотах вымышлены и используются исключительно в демонстрационных целях.',
    workFootnote: 'Избранные проекты · Вымышленные демонстрационные данные · Исходные репозитории приватные',
    close: 'Закрыть',
    overviewCta: 'Исходный репозиторий приватный. Здесь представлено описание проекта без раскрытия исходного кода и учётных данных.',
    approachEyebrow: 'МОЙ ПОДХОД К РАЗРАБОТКЕ',
    approachTitle: 'Ясность — тоже функциональность.',
    approachIntro: 'Хорошая инженерия — не только умение заставить систему работать. Важно, чтобы она оставалась понятной, поддерживаемой и надёжной по мере развития.',
    principles: [
      ['01', 'Понять предметную область', 'Начинать с реальных процессов, ограничений и людей, которые зависят от системы.'],
      ['02', 'Продумать границы', 'Разделять ответственность между API, бизнес-логикой, хранением данных и интерфейсом.'],
      ['03', 'Предусмотреть изменения', 'Выбирать явные правила, содержательные тесты и поддерживаемые решения вместо лишней сложности.'],
    ],
    expertiseEyebrow: 'ИНСТРУМЕНТЫ И ТЕХНОЛОГИИ',
    expertiseTitle: 'Мой технический стек',
    expertiseIntro: 'Backend-oriented full-stack инструментарий для создания веб-приложений — от модели данных до интерфейса.',
    groups: [
      ['Backend', 'Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'REST API'],
      ['Frontend', 'React', 'TypeScript', 'JavaScript', 'HTML и CSS', 'Thymeleaf'],
      ['Данные и поставка', 'PostgreSQL', 'Flyway', 'Docker', 'Maven', 'Автоматические тесты'],
    ],
    aboutEyebrow: 'НЕМНОГО ОБО МНЕ',
    aboutTitle: 'Разработка с пониманием цели.',
    aboutText: 'Я Ангелина Алёшина, full-stack разработчик с фокусом на backend. Мне нравится превращать сложные требования в структурированные системы и уделять внимание деталям, от которых зависит надёжность программного обеспечения.',
    aboutProfile: 'Открыть профиль GitHub',
    aboutAside: 'Продуманные системы.\nТочная инженерия.',
    contactEyebrow: 'ЕСТЬ ИНТЕРЕСНАЯ ЗАДАЧА?',
    contactTitle: 'Давайте создадим что-то значимое.',
    contactText: 'Для сотрудничества, профессиональных возможностей или разговора об инженерии — найдите меня на GitHub.',
    contactButton: 'Связаться через GitHub',
    footerLine: 'Создано с вниманием к деталям.',
    top: 'Наверх',
    projectData: [
      {
        id: 'cadres' as const,
        number: '01',
        name: 'CadresPlus',
        category: 'HR-МЕНЕДЖМЕНТ ПЛАТФОРМА',
        description: 'Мультитенантная HR-система для управления организациями, сотрудниками, кадровыми процессами и операционными данными.',
        stack: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
        highlights: ['Структура организаций и подразделений', 'Жизненный цикл сотрудников и кадровые события', 'Отпуска, отсутствия и рабочие графики', 'Компенсации, документы и отчётность'],
        note: 'SaaS-проект со сложной предметной областью, чётким разделением организаций, ролевым доступом и структурированными HR-процессами.',
      },
      {
        id: 'lavender' as const,
        number: '02',
        name: 'LavenderShop',
        category: 'E-COMMERCE ПРИЛОЖЕНИЕ',
        description: 'Full-stack интернет-магазин косметики с каталогом товаров, сценарием покупки и личным кабинетом клиента.',
        stack: ['Java 21', 'Spring Boot', 'React', 'JavaScript', 'PostgreSQL', 'Docker'],
        highlights: ['Каталог товаров и галереи изображений', 'JWT-аутентификация и роли USER/ADMIN', 'Корзина и история заказов', 'Отзывы, рейтинги и профили клиентов'],
        note: 'Полноценное commerce-приложение, объединяющее Spring backend, React-интерфейс и постоянное хранение товарных данных.',
      },
      {
        id: 'property' as const,
        number: '03',
        name: 'ImmovableProperty',
        category: 'МАРКЕТПЛЕЙС НЕДВИЖИМОСТИ',
        description: 'Платформа недвижимости, объединяющая публичные объявления, кабинеты пользователей и инструменты риелторов.',
        stack: ['Java 21', 'Spring Boot', 'Thymeleaf', 'PostgreSQL', 'Flyway', 'Docker'],
        highlights: ['Каталог недвижимости, поиск и фильтрация', 'Кабинеты пользователей и риелторов', 'Заявки, переписка и изображения объявлений', 'Начисления риелторам и отчётность'],
        note: 'Server-rendered маркетплейс с ролевыми сценариями, миграциями базы данных и управляемым хранением файлов.',
      },
    ] as Project[],
  },
}


const projectScreenshots: Record<ProjectId, ProjectScreenshot[]> = {
  cadres: [
    {
      src: cadresDashboard,
      altEn: 'CadresPlus organization dashboard with HR overview',
      altRu: 'Главная кадровая сводка CadresPlus с обзором HR-данных',
      captionEn: 'Organization dashboard',
      captionRu: 'Кадровая сводка организации',
    },
    {
      src: cadresLogin,
      altEn: 'StaffKG HR workspace sign-in screen',
      altRu: 'Экран входа в HR-систему StaffKG',
      captionEn: 'HR workspace sign-in',
      captionRu: 'Вход в рабочее пространство HR',
    },
    {
      src: cadresEmployees,
      altEn: 'CadresPlus employee directory with search and employee records',
      altRu: 'Список сотрудников CadresPlus с поиском и кадровыми записями',
      captionEn: 'Employee directory',
      captionRu: 'Список сотрудников',
    },
    {
      src: cadresEmployeeProfile,
      altEn: 'CadresPlus employee profile and employment information',
      altRu: 'Профиль сотрудника CadresPlus и сведения о трудоустройстве',
      captionEn: 'Employee profile and employment record',
      captionRu: 'Профиль сотрудника и сведения о трудоустройстве',
    },
    {
      src: cadresPayrollLeave,
      altEn: 'CadresPlus compensation and leave management screens',
      altRu: 'Экраны начисления оплаты труда и управления отпусками CadresPlus',
      captionEn: 'Compensation and leave management',
      captionRu: 'Оплата труда и управление отпусками',
    },
    {
      src: cadresEmploymentEvents,
      altEn: 'CadresPlus employee employment events and records timeline',
      altRu: 'Кадровые события и история записей сотрудника в CadresPlus',
      captionEn: 'Employment events and history',
      captionRu: 'Кадровые события и история',
    },
    {
      src: cadresReports,
      altEn: 'CadresPlus HR reports with filters and tabular results',
      altRu: 'HR-отчёты CadresPlus с фильтрами и табличными результатами',
      captionEn: 'HR reports and analytics',
      captionRu: 'HR-отчёты и аналитика',
    },
  ],
  lavender: [
    {
      src: lavenderCatalog,
      altEn: 'LavenderShop product catalogue with product cards',
      altRu: 'Каталог товаров LavenderShop с карточками продуктов',
      captionEn: 'Product catalogue',
      captionRu: 'Каталог товаров',
    },
    {
      src: lavenderProduct,
      altEn: 'LavenderShop product detail with image gallery and purchase controls',
      altRu: 'Карточка товара LavenderShop с галереей изображений и элементами покупки',
      captionEn: 'Product detail and image gallery',
      captionRu: 'Карточка товара и галерея изображений',
    },
    {
      src: lavenderLogin,
      altEn: 'LavenderShop customer sign-in screen',
      altRu: 'Экран входа покупателя LavenderShop',
      captionEn: 'Customer sign-in',
      captionRu: 'Вход покупателя',
    },
    {
      src: lavenderCart,
      altEn: 'LavenderShop shopping cart and order summary',
      altRu: 'Корзина LavenderShop и сводка заказа',
      captionEn: 'Shopping cart and order summary',
      captionRu: 'Корзина и состав заказа',
    },
  ],
  property: [
    {
      src: propertyListings,
      altEn: 'ImmovableProperty listing catalogue with search and filters',
      altRu: 'Каталог объявлений ImmovableProperty с поиском и фильтрами',
      captionEn: 'Property catalogue and filters',
      captionRu: 'Каталог недвижимости и фильтры',
    },
    {
      src: propertyHome,
      altEn: 'ImmovableProperty homepage with recommended listings',
      altRu: 'Главная страница ImmovableProperty с рекомендованными объявлениями',
      captionEn: 'Homepage and recommended listings',
      captionRu: 'Главная страница и рекомендуемые объявления',
    },
    {
      src: propertyDetail,
      altEn: 'ImmovableProperty property detail with image gallery and realtor information',
      altRu: 'Страница объекта недвижимости с галереей изображений и информацией о риелторе',
      captionEn: 'Property details and image gallery',
      captionRu: 'Карточка недвижимости и галерея изображений',
    },
    {
      src: propertyCalculatorComments,
      altEn: 'ImmovableProperty property detail with financial calculator and comments',
      altRu: 'Страница объекта недвижимости с финансовым калькулятором и комментариями',
      captionEn: 'Property calculator and comments',
      captionRu: 'Калькулятор недвижимости и комментарии',
    },
    {
      src: propertyLogin,
      altEn: 'ImmovableProperty account sign-in screen',
      altRu: 'Экран входа в личный кабинет ImmovableProperty',
      captionEn: 'Account sign-in',
      captionRu: 'Вход в личный кабинет',
    },
    {
      src: propertyRealtorProfile,
      altEn: 'ImmovableProperty realtor profile with listings and contact actions',
      altRu: 'Профиль риелтора ImmovableProperty с объявлениями и действиями связи',
      captionEn: 'Realtor profile and listings',
      captionRu: 'Профиль риелтора и объявления',
    },
    {
      src: propertyMessages,
      altEn: 'ImmovableProperty request-related messaging interface',
      altRu: 'Интерфейс сообщений по заявкам ImmovableProperty',
      captionEn: 'Request messaging',
      captionRu: 'Переписка по заявкам',
    },
  ],
}


type CaseStudy = {
  context: string
  architecture: string
  engineering: string
}

const caseStudyDetails: Record<ProjectId, Record<Language, CaseStudy>> = {
  cadres: {
    en: {
      context: 'An HR workspace for organizations that need to manage employee records and recurring employment processes in one place. The product scope brings organizational structure, employee lifecycle, leave, compensation and reporting into a connected workflow.',
      architecture: 'Java 21 and Spring Boot services with a React and TypeScript interface, PostgreSQL persistence and Flyway-managed schema changes. The domain is organization-aware and access is role-based, with distinct system administration and HR responsibilities.',
      engineering: 'The main engineering concern is keeping organization boundaries and employment workflows explicit: employee changes, leave and absence, work schedules, compensation, documents, audit records and operational reports.',
    },
    ru: {
      context: 'HR-пространство для организаций, которым нужно вести кадровые данные и регулярные процессы по сотрудникам в одной системе. Продукт объединяет организационную структуру, жизненный цикл сотрудника, отпуска, компенсации и отчётность.',
      architecture: 'Java 21 и Spring Boot на backend, интерфейс на React и TypeScript, PostgreSQL для хранения данных и Flyway для версионирования схемы. Предметная область учитывает организации, а доступ разделён по ролям системного администратора и HR.',
      engineering: 'Ключевой инженерный фокус — явные границы организаций и кадровые процессы: изменения по сотрудникам, отпуска и отсутствия, рабочие графики, компенсации, документы, аудит и операционная отчётность.',
    },
  },
  lavender: {
    en: {
      context: 'A cosmetics e-commerce experience that connects product discovery with a customer account, shopping cart and order history. The interface covers both the customer journey and protected administrative product operations.',
      architecture: 'Java 21 and Spring Boot expose the REST API; React provides the storefront; PostgreSQL stores application data. Authentication uses JWT, while Docker Compose runs the application behind an Nginx reverse proxy for the web interface, API and uploaded images.',
      engineering: 'The implementation spans product catalogues and galleries, validated image uploads, customer profiles and delivery addresses, cart and checkout flow, order history, reviews and USER / ADMIN permissions. Checkout is a demonstration flow and is not connected to a real payment provider.',
    },
    ru: {
      context: 'Интернет-магазин косметики, объединяющий поиск товаров, личный кабинет покупателя, корзину и историю заказов. Интерфейс охватывает как клиентский сценарий, так и защищённые административные операции с товарами.',
      architecture: 'Java 21 и Spring Boot предоставляют REST API, React отвечает за витрину, PostgreSQL хранит данные приложения. Аутентификация основана на JWT, а Docker Compose запускает приложение за Nginx reverse proxy для интерфейса, API и загруженных изображений.',
      engineering: 'Реализованные области включают каталог и галереи товаров, проверку загружаемых изображений, профили и адреса доставки, корзину и оформление заказа, историю заказов, отзывы и разграничение USER / ADMIN. Оформление заказа является демонстрационным сценарием и не подключено к реальному платёжному провайдеру.',
    },
  },
  property: {
    en: {
      context: 'A real-estate marketplace that combines public property discovery with dedicated user and realtor workspaces. Beyond listings, the product includes request conversations and administrative workflows for realtor compensation and reporting.',
      architecture: 'A Java 21 and Spring Boot MVC application rendered with Thymeleaf, using Spring Data JPA / Hibernate and PostgreSQL. Flyway manages database migrations; Docker Compose provides separate application and database services with persistent volumes for database data, uploads and logs.',
      engineering: 'The scope includes searchable property listings, reference directories, favourites and comments, contact and viewing requests, request-related messaging, listing and avatar uploads, realtor accruals and payout reports. Hibernate schema auto-update is disabled; schema changes are managed through Flyway migrations.',
    },
    ru: {
      context: 'Маркетплейс недвижимости, объединяющий публичный поиск объектов и отдельные рабочие пространства пользователей и риелторов. Помимо объявлений, система включает переписку по заявкам и административные процессы начислений и отчётности по риелторам.',
      architecture: 'Приложение на Java 21 и Spring Boot MVC с серверным рендерингом Thymeleaf, Spring Data JPA / Hibernate и PostgreSQL. Flyway управляет миграциями базы данных; Docker Compose поднимает отдельные сервисы приложения и БД с постоянными томами для данных, загрузок и журналов.',
      engineering: 'Функциональность охватывает поиск объявлений, справочники, избранное и комментарии, заявки на связь и просмотр, переписку по заявкам, загрузку фотографий и аватаров, начисления риелторам и отчёты по выплатам. Автоматическое изменение схемы Hibernate отключено; изменения оформляются миграциями Flyway.',
    },
  },
}

function Monogram({ large = false }: { large?: boolean }) {
  return (
    <span
      className={`monogram${large ? ' monogram--large' : ''}`}
      role="img"
      aria-label="ALYOSHINA monogram"
    >
      <img src={alyoshinaMonogram} alt="" draggable={false} />
    </span>
  )
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [activeProject, setActiveProject] = useState<ProjectId | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const modalRef = useRef<HTMLElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)
  const t = copy[language]
  const projects = t.projectData
  const selectedProject = projects.find((project) => project.id === activeProject)
  const selectedScreenshots = selectedProject ? projectScreenshots[selectedProject.id] : []
  const selectedCaseStudy = selectedProject ? caseStudyDetails[selectedProject.id][language] : null

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.pageDescription)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', t.pageTitle)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', t.pageDescription)
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'en' ? 'en_US' : 'ru_RU')
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', t.pageTitle)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', t.pageDescription)
  }, [language, t.pageDescription, t.pageTitle])

  useEffect(() => {
    if (!activeProject) return

    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.style.overflow = 'hidden'
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus())

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null)
        return
      }
      if (event.key !== 'Tab') return

      const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      const returnTarget = lastTriggerRef.current?.isConnected ? lastTriggerRef.current : previouslyFocused
      returnTarget?.focus()
    }
  }, [activeProject])

  const moveProject = (direction: -1 | 1) => {
    const currentIndex = projects.findIndex((project) => project.id === activeProject)
    if (currentIndex < 0) return
    const nextIndex = (currentIndex + direction + projects.length) % projects.length
    setActiveProject(projects[nextIndex].id)
  }

  const navigate = () => setMenuOpen(false)

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main-content">{language === 'en' ? 'Skip to content' : 'Перейти к содержимому'}</a>
      <header className="site-header">
        <a className="brand-lockup" href="#top" aria-label="ALYOSHINA home" onClick={navigate}>
          <Monogram />
          <span className="brand-word">ALYOSHINA<span className="brand-period">.</span></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav className={`main-nav${menuOpen ? ' main-nav--open' : ''}`} aria-label="Main navigation">
          <a href="#work" onClick={navigate}>{t.navWork}</a>
          <a href="#about" onClick={navigate}>{t.navAbout}</a>
          <a href="#expertise" onClick={navigate}>{t.navStack}</a>
          <a href="#contact" onClick={navigate}>{t.navContact}</a>
        </nav>

        <div className="header-actions">
          <div className="language-switch" aria-label="Language selector">
            <button type="button" className={language === 'en' ? 'is-active' : ''} onClick={() => setLanguage('en')} aria-pressed={language === 'en'}>EN</button>
            <span />
            <button type="button" className={language === 'ru' ? 'is-active' : ''} onClick={() => setLanguage('ru')} aria-pressed={language === 'ru'}>RU</button>
          </div>
          <a className="header-contact" href="#contact">{t.talk} <Arrow diagonal /></a>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} aria-label={language === 'en' ? 'Portfolio content' : 'Содержимое портфолио'}>
        <section className="hero-section">
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-copy">
            <div className="eyebrow eyebrow--light"><span className="eyebrow-dot" />{t.availability}</div>
            <h1>Thoughtful<br /><em>systems.</em><br />Precise<br /><em>engineering.</em></h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button button--light" href="#work">{t.explore}<Arrow diagonal /></a>
              <a className="text-link text-link--light" href="https://github.com/AngelinaAlyoshina" target="_blank" rel="noreferrer">{t.github}<Arrow diagonal /></a>
            </div>
            <p className="hero-note">{t.heroNote}</p>
          </div>

          <div className="hero-art" aria-label="ALYOSHINA abstract monogram artwork">
            <div className="art-orbit art-orbit--one" />
            <div className="art-orbit art-orbit--two" />
            <div className="art-index">AA <span>—</span> 01</div>
            <div className="art-monogram"><Monogram large /></div>
            <div className="art-caption">THOUGHTFUL SYSTEMS<br />PRECISE ENGINEERING</div>
            <span className="art-spark art-spark--one">✳</span>
            <span className="art-spark art-spark--two">✳</span>
          </div>

          <a href="#work" className="scroll-cue"><span className="scroll-line" />{t.scroll}</a>
          <div className="hero-side-label">A. ALYOSHINA&nbsp; / &nbsp;SOFTWARE ENGINEERING</div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-number">01</span>{t.workEyebrow}</div>
              <h2>{t.workTitle}<span className="heading-period">.</span></h2>
            </div>
            <p className="section-intro">{t.workIntro}</p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card project-card--${project.id}`} key={project.id}>
                <div className="project-card-preview">
                  <img
                    src={projectScreenshots[project.id][0].src}
                    alt={language === 'en' ? projectScreenshots[project.id][0].altEn : projectScreenshots[project.id][0].altRu}
                    loading="lazy"
                  />
                  <span>{language === 'en' ? 'APPLICATION SCREEN' : 'ЭКРАН ПРИЛОЖЕНИЯ'}</span>
                </div>
                <div className="project-card-top">
                  <span className="project-number">{project.number} / 03</span>
                  <span className="project-symbol" aria-hidden="true">{project.id === 'cadres' ? '◫' : project.id === 'lavender' ? '✳' : '⌂'}</span>
                </div>
                <div className="project-card-body">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.name}<span>.</span></h3>
                  <p className="project-description">{project.description}</p>
                </div>
                <div className="project-card-bottom">
                  <div className="tag-row">
                    {project.stack.slice(0, 4).map((item) => <span className="tech-tag" key={item}>{item}</span>)}
                  </div>
                  <div className="project-actions">
                    <button className="project-details" type="button" onClick={(event) => { lastTriggerRef.current = event.currentTarget; setActiveProject(project.id) }}>{t.details}<Arrow diagonal /></button>
                    <span className="private-label"><span />{t.private}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="work-footnote"><span className="footnote-line" />{t.workFootnote}</div>
        </section>

        <section className="approach-section" id="about">
          <div className="section-wrap approach-inner">
            <div className="approach-heading">
              <div className="eyebrow eyebrow--light"><span className="eyebrow-number">02</span>{t.approachEyebrow}</div>
              <h2>{t.approachTitle}</h2>
              <p>{t.approachIntro}</p>
              <div className="approach-signature"><Monogram /><span>ALYOSHINA<br /><small>ENGINEERING MINDSET</small></span></div>
            </div>
            <div className="principle-list">
              {t.principles.map(([number, title, text]) => (
                <article className="principle-item" key={number}>
                  <span className="principle-number">{number}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                  <Arrow diagonal />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="expertise-section section-wrap" id="expertise">
          <div className="section-heading section-heading--expertise">
            <div>
              <div className="eyebrow"><span className="eyebrow-number">03</span>{t.expertiseEyebrow}</div>
              <h2>{t.expertiseTitle}<span className="heading-period">.</span></h2>
            </div>
            <p className="section-intro">{t.expertiseIntro}</p>
          </div>
          <div className="expertise-grid">
            {t.groups.map(([title, ...items], index) => (
              <article className="expertise-card" key={title}>
                <span className="expertise-index">0{index + 1}</span>
                <h3>{title}</h3>
                <ul>{items.map((item) => <li key={item}>{item}<span>↗</span></li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section section-wrap">
          <div className="about-mark"><Monogram large /><span>AA / 2026</span></div>
          <div className="about-copy">
            <div className="eyebrow"><span className="eyebrow-number">04</span>{t.aboutEyebrow}</div>
            <h2>{t.aboutTitle}</h2>
            <p>{t.aboutText}</p>
            <a className="about-profile-link" href="https://github.com/AngelinaAlyoshina" target="_blank" rel="noreferrer">{t.aboutProfile}<Arrow diagonal /></a>
          </div>
          <blockquote>{t.aboutAside.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</blockquote>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner section-wrap">
            <div className="eyebrow eyebrow--light"><span className="eyebrow-dot" />{t.contactEyebrow}</div>
            <h2>{t.contactTitle}</h2>
            <div className="contact-bottom">
              <p>{t.contactText}</p>
              <a className="button button--light" href="https://github.com/AngelinaAlyoshina" target="_blank" rel="noreferrer">{t.contactButton}<Arrow diagonal /></a>
            </div>
            <div className="contact-watermark" aria-hidden="true">AA</div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#top">ALYOSHINA<span>.</span></a>
        <span>{t.footerLine}</span>
        <div><a href="https://github.com/AngelinaAlyoshina" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a><a href="#top">{t.top} ↑</a></div>
        <small>© 2026 ANGELINA ALYOSHINA</small>
      </footer>

      {selectedProject && selectedCaseStudy && (
        <div className="modal-layer" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveProject(null) }}>
          <section ref={modalRef} className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex={-1}>
            <div className="modal-topline"><span>{t.caseStudyLabel} / {selectedProject.number} <i>·</i> {selectedProject.category}</span><button ref={closeButtonRef} type="button" onClick={() => setActiveProject(null)} aria-label={t.close}>×</button></div>
            <p className="project-category">{selectedProject.category}</p>
            <h2 id="modal-title">{selectedProject.name}<span>.</span></h2>
            <p className="modal-description">{selectedProject.description}</p>
            <div className="case-study-grid">
              <article className="case-study-panel case-study-panel--context">
                <span className="case-study-label">{t.caseContext}</span>
                <p>{selectedCaseStudy.context}</p>
              </article>
              <article className="case-study-panel">
                <span className="case-study-label">{t.caseArchitecture}</span>
                <p>{selectedCaseStudy.architecture}</p>
              </article>
            </div>
            <article className="case-study-focus">
              <span className="case-study-label">{t.caseEngineering}</span>
              <p>{selectedCaseStudy.engineering}</p>
            </article>
            <div className="demo-data-notice" role="note">
              <strong>{t.demoDataTitle}</strong>
              <p>{t.demoDataNotice}</p>
            </div>
            <div className="modal-gallery-section">
              <div className="modal-gallery-heading">
                <h3>{t.screenshotsTitle}</h3>
                <span>{t.screenshotsHint} · {String(selectedScreenshots.length).padStart(2, '0')}</span>
              </div>
              <div className="modal-gallery">
                {selectedScreenshots.map((screenshot) => (
                  <figure className="modal-shot" key={screenshot.src}>
                    <a href={screenshot.src} target="_blank" rel="noreferrer" aria-label={language === 'en' ? `Open full screenshot: ${screenshot.captionEn}` : `Открыть скриншот: ${screenshot.captionRu}`}>
                      <img
                        src={screenshot.src}
                        alt={language === 'en' ? screenshot.altEn : screenshot.altRu}
                        loading="lazy"
                      />
                      <span className="shot-open" aria-hidden="true">↗</span>
                    </a>
                    <figcaption>{language === 'en' ? screenshot.captionEn : screenshot.captionRu}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <div className="modal-divider" />
            <h3>{language === 'en' ? 'Selected capabilities' : 'Основные возможности'}</h3>
            <ul className="modal-highlights">{selectedProject.highlights.map((item) => <li key={item}><span>＋</span>{item}</li>)}</ul>
            <div className="modal-divider" />
            <h3>{language === 'en' ? 'Technology' : 'Технологии'}</h3>
            <div className="tag-row modal-tags">{selectedProject.stack.map((item) => <span className="tech-tag" key={item}>{item}</span>)}</div>
            <p className="modal-note">{selectedProject.note}</p>
            <p className="modal-private-note">{t.overviewCta}</p>
            <div className="modal-project-navigation">
              <button type="button" onClick={() => moveProject(-1)}><span>←</span>{t.previousProject}</button>
              <button type="button" onClick={() => moveProject(1)}>{t.nextProject}<span>→</span></button>
            </div>
            <button className="modal-close-button" type="button" onClick={() => setActiveProject(null)}>{t.close}<Arrow /></button>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
