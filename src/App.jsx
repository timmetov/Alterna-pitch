import React, { useState, useEffect, useRef } from "react";
import {
  Globe, MessageCircle, Send, Users, TrendingUp,
  Sparkles, Bot, Landmark, GraduationCap, ArrowRight,
  Compass, Trophy, Building2, Video, Database, Coffee, Map,
  Briefcase, Cpu, Rocket, Mountain, UtensilsCrossed, Smartphone, Menu, X,
  ChevronRight, Loader2, BookOpen, Check,
  CalendarDays, Film, Mic, Handshake, MessageSquare, Plus
} from "lucide-react";

/* ============================= design tokens ============================= */
const C = {
  navy: "#12141C",
  navyCard: "#1B1F2B",
  navyBorder: "#2A2F3D",
  green: "#16C784",
  greenPale: "#E7FBF3",
  ink: "#12141C",
  gray: "#6B7280",
  grayLight: "#9CA3AF",
  border: "#E7E7EA",
  bg: "#FAFAFA",
  white: "#FFFFFF",
  red: "#2F6BFF",
  redDark: "#1E4FD6",
  redPale: "#E8F0FF",
  pink: "#EEF3FB",
  blue: "#5C7A99",
  bluePale: "#EEF1F5",
  badgeDarkBg: "rgba(47,107,255,0.14)",
  badgeDarkFg: "#8FB3F0",
  heroGlow: "rgba(47,107,255,0.18)",
  badgeEarnedBorder: "#CFE0FF",
  badgeEarnedBg: "#F3F8FF",
};

const globalStyle = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@600;800&family=Inter:wght@400;500;600&display=swap');
@keyframes pulseDot { 0%,100%{ opacity:1; } 50%{ opacity:.35; } }
@keyframes floaty { 0%,100%{ transform: translateY(0);} 50%{ transform: translateY(-6px);} }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
* { box-sizing: border-box; }

.mv-hamburger { display: none; }

@media (max-width: 760px) {
  body, html { overflow-x: hidden; }
  .desktop-nav-links, .desktop-nav-controls { display: none !important; }
  .mv-hamburger { display: flex !important; }

  .mv-grid { grid-template-columns: 1fr !important; }
  .mv-grid-2col { grid-template-columns: repeat(2, 1fr) !important; gap: 8px !important; }

  .hero-h1 { font-size: 30px !important; }
  .hero-ctas { flex-direction: column !important; }
  .hero-ctas button { width: 100% !important; justify-content: center !important; }

  .tab-row { flex-wrap: wrap !important; }
  .tab-btn { padding: 8px 14px !important; font-size: 12px !important; }

  .passport-header { flex-wrap: wrap !important; row-gap: 12px !important; }
  .passport-header > div:last-child { text-align: left !important; }
  .passport-card { padding: 20px !important; }
  .table-header-row { display: none !important; }

  .section-pad { padding-top: 56px !important; }

  .ai-columns { grid-template-columns: 1fr !important; }
}
`;


/* ============================== translations ============================== */
const T = {
  ru: {
    langName: "RU",
    nav: ["Проблема", "Решение", "Паспорт", "Ortam", "Отличия", "Команда"],
    contactBtn: "Связаться",
    hero: {
      badge: "Новая эра EdTech",
      h1a: "Турецкий язык",
      h1b: "как путешествие по Турции",
      desc: "Alterna Turkish - маршрут по уровням A1–C1, реальные жизненные сценарии, разговорная практика и сообщество Ortam. Вместо очередного скучного учебника.",
      cta1: "Узнать больше",
      cta2: "ИИ-демо",
    },
    problem: {
      badge: "Проблема",
      title: "Ученику дают язык",
      accent: "как учебник, а не как среду",
      desc: "Приложения, курсы и репетиторы есть - но большинство учеников так и не начинает свободно говорить. Особенно когда турецкий нужен не для оценки, а для жизни: переезда, учёбы, работы, аренды жилья.",
      points: [
        { title: "Приложения дают слова, а не среду", desc: "Упражнения и геймификация не создают живого языкового окружения, в котором хочется говорить.", icon: BookOpen },
        { title: "Результат репетитора - лотерея", desc: "Практика с преподавателем есть, но качество и результат целиком зависят от конкретного человека.", icon: Users },
        { title: "Свободный контент разрознён", desc: "YouTube, Instagram и Telegram полезны, но не складываются в понятную траекторию обучения.", icon: Globe },
      ],
    },
    concept: {
      badge: "Наше решение",
      title: "Турецкий язык",
      accent: "как путешествие по Турции",
      desc: "Каждый уровень связан с городом и реальными жизненными сценариями - от первых фраз в кафе до аргументированной дискуссии о культуре. Alterna - это полноценное приложение для App Store и Google Play, объединяющее тревел-квест, AI-ассистента, культурный блог и Ortam в единый паспорт прогресса - чтобы турецкий стал приключением, а не курсом.",
    },
    levels: [
      { code: "A1", city: "Стамбул", desc: "Фразы, кафе, транспорт", icon: Building2 },
      { code: "A2", city: "Измир", desc: "Покупки, жильё, город", icon: Coffee },
      { code: "B1", city: "Анталья", desc: "Университет, аренда, работа", icon: Map },
      { code: "B2", city: "Анкара", desc: "Документы, собеседования", icon: Briefcase },
      { code: "C1", city: "Самсун", desc: "Культура, дискуссии, свобода речи", icon: Landmark },
    ],
    usp: {
      badge: "УТП",
      tagline: "Турецкий как путешествие по Турции, а не как скучный учебник",
      formula: ["Изучение турецкого", "Travel-маршрут", "Реальные сценарии", "Разговорное сообщество"],
      result: "Alterna Turkish",
    },
    tabs: {
      labels: ["Паспорт", "ИИ-ассистент", "Ortam", "Культурный блог"],
      passport: {
        title: "ALTERNA ПАСПОРТ",
        sub: "Travel-Quest • Турция",
        cities: "3/5 городов пройдено",
        progressLabel: "Общий прогресс",
        stampsLabel: "ШТАМПЫ / ГОРОДСКИЕ ПЕЧАТИ",
        badgesLabel: "БЕЙДЖИ И ДОСТИЖЕНИЯ",
        badges: [
          { name: "Исследователь", desc: "Первый город пройден", locked: false, icon: Map },
          { name: "Путешественник", desc: "3 города пройдено", locked: false, icon: Compass },
          { name: "Посол культуры", desc: "Все уровни A завершены", locked: false, icon: Sparkles },
          { name: "Дипломат", desc: "Достигнут уровень B1", locked: true, icon: Users },
          { name: "Эксперт", desc: "Достигнут уровень B2", locked: true, icon: GraduationCap },
          { name: "Мастер", desc: "Все города пройдены", locked: true, icon: Trophy },
        ],
      },
      ai: {
        title: "Как будет работать ИИ-практика",
        desc: "Идея: ученики общаются с виртуальными персонажами по уровням и тренируют реальные ситуации без страха ошибиться. Ниже - интерактивный пример концепции: выберите уровень и напишите что-нибудь по-турецки.",
        langNameForAI: "Russian",
        roles: [
          { code: "A1", city: "Стамбул", role: "Продавец симитов", greetingTr: "Merhaba! Simit ister misin?", greeting: "Привет! Хочешь симит?" },
          { code: "A2", city: "Измир", role: "Официант в кафе", greetingTr: "Hoş geldiniz! Ne içmek istersiniz?", greeting: "Добро пожаловать! Что будете пить?" },
          { code: "B1", city: "Анталья", role: "Гид по туру", greetingTr: "Bugün hangi tarihi yerleri görmek istersiniz?", greeting: "Какие исторические места вы хотите увидеть сегодня?" },
          { code: "B2", city: "Анкара", role: "Деловой партнёр", greetingTr: "Toplantıya başlayalım mı? Projenizden bahseder misiniz?", greeting: "Начнём встречу? Расскажете о своём проекте?" },
          { code: "C1+", city: "Каппадокия / Черноморье", role: "Местный житель", greetingTr: "Bu bölgenin kültürü hakkında ne düşünüyorsun?", greeting: "Что ты думаешь о культуре этого региона?" },
        ],
        inputPlaceholder: "Ответьте на турецком...",
        send: "Отправить",
        correctionLabel: "Исправление:",
        thinking: "Печатает...",
        sendError: "Не удалось получить ответ. Попробуйте ещё раз.",
      },
      community: {
        title: "Ortam - среда, где турецкий становится частью жизни",
        desc: "Разговорные клубы, voice practice, movie nights и buddy system закрывают главную боль: «я учу язык, но мне не с кем говорить».",
        mapTitle: "Ученики по всему миру",
        mapHint: "Нажмите на точку на карте",
        liveTag: "Инфраструктура уже развёрнута в пилотном режиме",
        cards: [
          { title: "Speaking Club", desc: "Живая практика в Google Meet", icon: Video },
          { title: "Movie Nights", desc: "Разбор фраз и диалогов из фильмов", icon: Film },
          { title: "Buddy System", desc: "Постоянный партнёр для практики", icon: Handshake },
          { title: "База данных Notion", desc: "Подбор пар и учёт прогресса", icon: Database },
        ],
        tableTitle: "База учеников и networking",
        tableSub: "Предпросмотр системы",
        cols: ["Ученик", "Локация", "Уровень", "Интересы"],
        rows: [
          { name: "Elena V.", loc: "Москва", level: "A2", interest: "Путешествия, литература" },
          { name: "John D.", loc: "Лондон", level: "B1", interest: "IT, история" },
          { name: "Aigerim S.", loc: "Алматы", level: "B2", interest: "Кино, стартапы" },
          { name: "Carlos M.", loc: "Сан-Паулу", level: "A1", interest: "Музыка, футбол" },
          { name: "Fatima Z.", loc: "Каир", level: "B1", interest: "Бизнес, путешествия" },
          { name: "Yuki T.", loc: "Токио", level: "A2", interest: "Аниме, языковой обмен" },
          { name: "Emre K.", loc: "Берлин", level: "C1", interest: "Культура, дипломатия" },
          { name: "Sarah W.", loc: "Сидней", level: "A1", interest: "Путешествия, фотография" },
        ],
        ctaAll: "Вся сеть",
      },
      blog: {
        badge: "Культурный блог",
        title: "Исследуй Турцию изнутри",
        desc: "Изучение языка - это не просто зубрёжка. Интегрированный «Культурный блог» знакомит с наследием, географией и традициями страны, обеспечивая глубокую интеграцию экспатов и релокантов в общество.",
        categories: [
          {
            title: "История и Наследие",
            desc: "Историческое путешествие от Османской империи до Республики, от античных городов до музеев.",
            topics: ["Секреты Дворца Топкапы", "Гид по Античному Эфесу", "История Айя-Софии"],
            icon: Landmark,
          },
          {
            title: "Традиции и Культура",
            desc: "Повседневная жизнь турецкого народа, гостеприимство и многовековые традиции.",
            topics: ["Ритуал Турецкого Кофе", "Традиционный Хаммам", "Амулет от сглаза (Назар)"],
            icon: Coffee,
          },
          {
            title: "География и Природа",
            desc: "Маршруты от скал Каппадокии до зелёных плато Черного моря.",
            topics: ["Воздушные шары Каппадокии", "Травертины Памуккале", "Тайны Босфора"],
            icon: Mountain,
          },
          {
            title: "Кухня и Гастрономия",
            desc: "Всемирно известная турецкая кухня: от кебабов до уличной еды.",
            topics: ["Регионы Кебабов", "История Баклавы и Лукума", "Гид по Уличной Еде"],
            icon: UtensilsCrossed,
          },
        ],
      },
    },
    moat: {
      badge: "Отличия от конкурентов",
      title: "Мы не копируем Duolingo, Babbel или Preply",
      desc: "Alterna объединяет то, что другие продукты предлагают только по отдельности.",
      points: [
        { title: "Языковые приложения (Duolingo, Babbel)", desc: "Делают акцент на упражнениях. Alterna - на применении языка в жизни.", icon: Rocket },
        { title: "Репетиторские платформы (Preply)", desc: "Дают отдельные уроки. Alterna - целостную систему: маршрут, материалы, speaking club и сообщество.", icon: Users },
        { title: "Классические курсы", desc: "Сухая грамматика. Alterna - город, ситуация, фраза, практика и результат.", icon: BookOpen },
        { title: "Бесплатный контент (YouTube, Instagram, Telegram)", desc: "Полезный, но разрозненный хаос. Alterna превращает его в понятную траекторию.", icon: Globe },
      ],
      positioning: {
        conclusion: "У Alterna есть все перспективы стать лучшим EdTech и TravelTech приложением для изучения турецкого языка и знакомства со страной.",
      },
    },
    validation: {
      badge: "Подтверждение спроса",
      value: "85%",
      prefix: "По результатам нашего недавнего опроса среди изучающих турецкий язык,",
      text: "пользователей считают концепцию Travel-Quest увлекательной и сильно мотивирующей.",
      methodology: "Опрос проведён в рамках маркетингового исследования в нашем Telegram-канале и в приложении Threads.",
    },
    status: {
      badge: "Как мы работаем сейчас",
      title: "MVP на стадии проверки формата",
      desc: "Цель этого этапа - проверить формат, собрать первых учеников, получить обратную связь и подтвердить готовность платить.",
      items: [
        { title: "Материалы в Notion / PDF", desc: "Маршруты A1–B1 уже оформлены", icon: BookOpen },
        { title: "My Daily Turkish", desc: "Формат ежедневной практики", icon: CalendarDays },
        { title: "From Movies", desc: "Изучение языка через фильмы и сериалы", icon: Film },
        { title: "Speaking Club", desc: "Живая практика в Google Meet", icon: Mic },
        { title: "Telegram-экосистема", desc: "Канал, чат и бот", icon: Send },
        { title: "Instagram и Threads", desc: "Контент и охват аудитории", icon: MessageSquare },
      ],
    },
    team: {
      badge: "Команда",
      title: "Команда, которая уже строила продукты с нуля",
      desc: "Не первый проект и не только теория за плечами.",
      members: [
        {
          name: "Тимур Ахметов",
          role: "Основатель и CEO",
          education: "Электротехника и электроника, Akdeniz University · 2022 - н.в. · Анталья",
          highlightTitle: "Опыт развития технологических продуктов",
          highlightDesc: "Основатель e-Agro PRO (B2B маркетплейс для агросектора, с 11/2025) - самостоятельно выстраивал бизнес-модель и техническую архитектуру. Также преподаёт турецкий и английский иностранцам и готовит к экзамену IELTS - знает продукт Alterna изнутри, как преподаватель.",
          languages: [
            { name: "Английский", level: "C1/C2" },
            { name: "Турецкий", level: "C2 (академический)" },
            { name: "Русский", level: "Родной" },
            { name: "Казахский", level: "Родной" },
          ],
          skills: ["Продуктовый менеджмент", "No-code разработка", "Digital-маркетинг", "Комьюнити-менеджмент"],
          icon: GraduationCap,
          highlightIcon: Rocket,
        },
        {
          name: "Шынгыс Нарсейит",
          role: "CTO и Lead Developer",
          education: "Robotics & AI, University of Klagenfurt (Австрия) · с 2023",
          highlightTitle: "Уже строил и данные, и аудиторию",
          highlightDesc: "Стажировки в SOLIA (Вена) и World Olympians Association - строил пайплайны данных и автоматизировал отчётность. Параллельно вырастил tech-аудиторию 30 000+ подписчиков в Threads и TikTok - тот самый навык community-led роста, на который опирается Ortam.",
          languages: [
            { name: "Английский", level: "C1/C2" },
            { name: "Немецкий", level: "A2" },
            { name: "Русский", level: "Родной" },
            { name: "Казахский", level: "Родной" },
          ],
          skills: ["Python и ML (PyTorch, TensorFlow)", "Data Engineering", "Рост tech-аудитории", "Full-stack и AI-интеграции"],
          icon: Cpu,
          highlightIcon: TrendingUp,
        },
      ],
    },
    cta: {
      title: "Давайте вместе вырастим это видение",
      desc: "Развитие EdTech-экосистемы Alterna, инвестиционные возможности или менторство - свяжитесь с нами.",
      phone: "Позвонить",
      telegram: "Написать в Telegram",
      whatsapp: "Написать в WhatsApp",
      email: "Email",
    },
    footer: "© 2026 ALTERNA EDTECH. Все права защищены.",
  },

  en: {
    langName: "EN",
    nav: ["Problem", "Solution", "Passport", "Ortam", "Why Us", "Team"],
    contactBtn: "Contact",
    hero: {
      badge: "A New Era in EdTech",
      h1a: "Turkish",
      h1b: "as a Journey Across Türkiye",
      desc: "Alterna Turkish - a route through A1–C1 levels, real-life scenarios, speaking practice, and the Ortam community. Instead of yet another dull textbook.",
      cta1: "Learn More",
      cta2: "AI Demo",
    },
    problem: {
      badge: "Problem",
      title: "Learners get the language",
      accent: "as a textbook, not as an environment",
      desc: "Apps, courses, and tutors all exist - yet most learners never start speaking freely. Especially when Turkish is needed not for a grade, but for life: relocating, studying, working, renting a home.",
      points: [
        { title: "Apps give words, not an environment", desc: "Exercises and gamification don't create a living language environment you actually want to speak in.", icon: BookOpen },
        { title: "A tutor's result is a lottery", desc: "Practice exists, but the quality and outcome depend entirely on the specific teacher.", icon: Users },
        { title: "Free content is scattered", desc: "YouTube, Instagram, and Telegram are useful, but they don't add up to a clear learning path.", icon: Globe },
      ],
    },
    concept: {
      badge: "Our Solution",
      title: "Turkish",
      accent: "as a Journey Across Türkiye",
      desc: "Every level is tied to a city and real-life scenarios - from your first café phrases to an argued discussion about culture. Alterna is a full-fledged app for the App Store and Google Play, bringing the travel-quest, AI assistant, culture blog, and Ortam together into a single progress passport - turning Turkish into an adventure, not a course.",
    },
    levels: [
      { code: "A1", city: "Istanbul", desc: "Phrases, cafés, transport", icon: Building2 },
      { code: "A2", city: "Izmir", desc: "Shopping, housing, city life", icon: Coffee },
      { code: "B1", city: "Antalya", desc: "University, renting, work", icon: Map },
      { code: "B2", city: "Ankara", desc: "Documents, interviews", icon: Briefcase },
      { code: "C1", city: "Samsun", desc: "Culture, discussion, fluency", icon: Landmark },
    ],
    usp: {
      badge: "USP",
      tagline: "Turkish as a journey across Türkiye, not as a dull textbook",
      formula: ["Turkish learning", "Travel route", "Real-life scenarios", "Speaking community"],
      result: "Alterna Turkish",
    },
    tabs: {
      labels: ["Passport", "AI Assistant", "Ortam", "Culture Blog"],
      passport: {
        title: "ALTERNA PASSPORT",
        sub: "Travel-Quest • Türkiye",
        cities: "3/5 cities completed",
        progressLabel: "Overall progress",
        stampsLabel: "STAMPS / CITY MARKS",
        badgesLabel: "BADGES & ACHIEVEMENTS",
        badges: [
          { name: "Explorer", desc: "First city completed", locked: false, icon: Map },
          { name: "Traveler", desc: "3 cities completed", locked: false, icon: Compass },
          { name: "Culture Ambassador", desc: "All A-levels finished", locked: false, icon: Sparkles },
          { name: "Diplomat", desc: "Reached B1 level", locked: true, icon: Users },
          { name: "Expert", desc: "Reached B2 level", locked: true, icon: GraduationCap },
          { name: "Master", desc: "All cities completed", locked: true, icon: Trophy },
        ],
      },
      ai: {
        title: "How AI Practice Will Work",
        desc: "The idea: learners chat with level-specific virtual characters and rehearse real scenarios without fear of mistakes. Below is an interactive concept preview - pick a level and type something in Turkish.",
        langNameForAI: "English",
        roles: [
          { code: "A1", city: "Istanbul", role: "Simit Vendor", greetingTr: "Merhaba! Simit ister misin?", greeting: "Hi! Want a simit?" },
          { code: "A2", city: "Izmir", role: "Café Waiter", greetingTr: "Hoş geldiniz! Ne içmek istersiniz?", greeting: "Welcome! What would you like to drink?" },
          { code: "B1", city: "Antalya", role: "Tour Guide", greetingTr: "Bugün hangi tarihi yerleri görmek istersiniz?", greeting: "Which historical sites would you like to see today?" },
          { code: "B2", city: "Ankara", role: "Business Partner", greetingTr: "Toplantıya başlayalım mı? Projenizden bahseder misiniz?", greeting: "Shall we start the meeting? Could you tell me about your project?" },
          { code: "C1+", city: "Cappadocia / Black Sea", role: "Local Resident", greetingTr: "Bu bölgenin kültürü hakkında ne düşünüyorsun?", greeting: "What do you think about the culture of this region?" },
        ],
        inputPlaceholder: "Reply in Turkish...",
        send: "Send",
        correctionLabel: "Correction:",
        thinking: "Typing...",
        sendError: "Couldn't get a reply. Please try again.",
      },
      community: {
        title: "Ortam - the Environment Where Turkish Becomes Part of Life",
        desc: "Speaking clubs, voice practice, movie nights, and a buddy system solve the real pain point: 'I'm learning the language, but I have no one to speak it with.'",
        mapTitle: "Students Around the World",
        mapHint: "Click a point on the map",
        liveTag: "Infrastructure already deployed in pilot mode",
        cards: [
          { title: "Speaking Club", desc: "Live practice on Google Meet", icon: Video },
          { title: "Movie Nights", desc: "Breaking down phrases and dialogue from films", icon: Film },
          { title: "Buddy System", desc: "A steady practice partner", icon: Handshake },
          { title: "Notion Database", desc: "Matching & progress tracking", icon: Database },
        ],
        tableTitle: "Student Database & Networking",
        tableSub: "System preview",
        cols: ["Student", "Location", "Level", "Interests"],
        rows: [
          { name: "Elena V.", loc: "Moscow", level: "A2", interest: "Travel, literature" },
          { name: "John D.", loc: "London", level: "B1", interest: "IT, history" },
          { name: "Aigerim S.", loc: "Almaty", level: "B2", interest: "Film, startups" },
          { name: "Carlos M.", loc: "São Paulo", level: "A1", interest: "Music, football" },
          { name: "Fatima Z.", loc: "Cairo", level: "B1", interest: "Business, travel" },
          { name: "Yuki T.", loc: "Tokyo", level: "A2", interest: "Anime, language exchange" },
          { name: "Emre K.", loc: "Berlin", level: "C1", interest: "Culture, diplomacy" },
          { name: "Sarah W.", loc: "Sydney", level: "A1", interest: "Travel, photography" },
        ],
        ctaAll: "See Full Network",
      },
      blog: {
        badge: "Culture Blog",
        title: "Explore Türkiye From the Inside",
        desc: "Learning a language isn't just memorization. The built-in 'Culture Blog' introduces the country's heritage, geography, and traditions, helping expats and relocators truly integrate into society.",
        categories: [
          {
            title: "History & Heritage",
            desc: "A historical journey from the Ottoman Empire to the Republic, from ancient cities to museums.",
            topics: ["Secrets of Topkapi Palace", "A Guide to Ancient Ephesus", "The Story of Hagia Sophia"],
            icon: Landmark,
          },
          {
            title: "Traditions & Culture",
            desc: "Everyday life of the Turkish people, hospitality, and centuries-old traditions.",
            topics: ["The Turkish Coffee Ritual", "The Traditional Hammam", "The Evil Eye Charm (Nazar)"],
            icon: Coffee,
          },
          {
            title: "Geography & Nature",
            desc: "Routes from the rock formations of Cappadocia to the green plateaus of the Black Sea.",
            topics: ["Hot Air Balloons of Cappadocia", "The Travertines of Pamukkale", "Secrets of the Bosphorus"],
            icon: Mountain,
          },
          {
            title: "Cuisine & Gastronomy",
            desc: "World-famous Turkish cuisine: from kebabs to street food.",
            topics: ["Regional Kebab Styles", "The Story of Baklava & Turkish Delight", "A Street Food Guide"],
            icon: UtensilsCrossed,
          },
        ],
      },
    },
    moat: {
      badge: "Competitive Differentiation",
      title: "We're Not Copying Duolingo, Babbel, or Preply",
      desc: "Alterna combines what other products only offer separately.",
      points: [
        { title: "Language apps (Duolingo, Babbel)", desc: "Focus on exercises. Alterna focuses on using the language in real life.", icon: Rocket },
        { title: "Tutoring platforms (Preply)", desc: "Offer individual lessons. Alterna offers a full system: route, materials, speaking club, and community.", icon: Users },
        { title: "Classic courses", desc: "Dry grammar. Alterna gives you a city, a situation, a phrase, practice, and a result.", icon: BookOpen },
        { title: "Free content (YouTube, Instagram, Telegram)", desc: "Useful but scattered chaos. Alterna turns it into a clear learning path.", icon: Globe },
      ],
      positioning: {
        conclusion: "Alterna has every prospect of becoming the best EdTech and TravelTech app for learning Turkish and discovering the country.",
      },
    },
    validation: {
      badge: "Confirmed Demand",
      value: "85%",
      prefix: "According to our recent survey among Turkish learners,",
      text: "of respondents find the Travel-Quest concept engaging and highly motivating.",
      methodology: "The survey was conducted as part of marketing research in our Telegram channel and on Threads.",
    },
    status: {
      badge: "How We Work Today",
      title: "MVP in Format-Validation Stage",
      desc: "The goal of this stage is to validate the format, onboard first learners, gather feedback, and confirm willingness to pay.",
      items: [
        { title: "Materials in Notion / PDF", desc: "A1–B1 routes are already built", icon: BookOpen },
        { title: "My Daily Turkish", desc: "A daily practice format", icon: CalendarDays },
        { title: "From Movies", desc: "Learning the language through films and series", icon: Film },
        { title: "Speaking Club", desc: "Live practice on Google Meet", icon: Mic },
        { title: "Telegram Ecosystem", desc: "Channel, chat, and bot", icon: Send },
        { title: "Instagram & Threads", desc: "Content and audience reach", icon: MessageSquare },
      ],
    },
    team: {
      badge: "Team",
      title: "A Team That Has Already Built Products From Scratch",
      desc: "Not a first project, and not just theory.",
      members: [
        {
          name: "Timur Akhmetov",
          role: "Founder & CEO",
          education: "Electrical & Electronic Engineering, Akdeniz University · 2022 - Present · Antalya",
          highlightTitle: "Experience building tech products",
          highlightDesc: "Founder of e-Agro PRO (a B2B agricultural marketplace, since 11/2025) - personally built the business model and technical architecture. Also teaches Turkish and English to foreigners and prepares students for the IELTS exam - he knows the Alterna product from the inside, as a teacher himself.",
          languages: [
            { name: "English", level: "C1/C2" },
            { name: "Turkish", level: "C2 (academic)" },
            { name: "Russian", level: "Native" },
            { name: "Kazakh", level: "Native" },
          ],
          skills: ["Product Management", "No-Code Development", "Digital Marketing", "Community Management"],
          icon: GraduationCap,
          highlightIcon: Rocket,
        },
        {
          name: "Shyngys Narseyit",
          role: "CTO & Lead Developer",
          education: "Robotics & AI, University of Klagenfurt (Austria) · since 2023",
          highlightTitle: "Already built both data systems and an audience",
          highlightDesc: "Interned at SOLIA (Vienna) and the World Olympians Association - built data pipelines and automated reporting. In parallel, grew a tech audience of 30,000+ followers on Threads and TikTok - exactly the community-led growth skill Ortam relies on.",
          languages: [
            { name: "English", level: "C1/C2" },
            { name: "German", level: "A2" },
            { name: "Russian", level: "Native" },
            { name: "Kazakh", level: "Native" },
          ],
          skills: ["Python & ML (PyTorch, TensorFlow)", "Data Engineering", "Tech Audience Growth", "Full-Stack & AI Integrations"],
          icon: Cpu,
          highlightIcon: TrendingUp,
        },
      ],
    },
    cta: {
      title: "Let's Grow This Vision Together",
      desc: "Growing the Alterna EdTech ecosystem, evaluating investment opportunities, or mentoring - get in touch.",
      phone: "Call",
      telegram: "Message on Telegram",
      whatsapp: "Message on WhatsApp",
      email: "Email",
    },
    footer: "© 2026 ALTERNA EDTECH. All rights reserved.",
  },

  tr: {
    langName: "TR",
    nav: ["Sorun", "Çözüm", "Pasaport", "Ortam", "Neden Biz", "Ekip"],
    contactBtn: "İletişim",
    hero: {
      badge: "EdTech'te Yeni Dönem",
      h1a: "Türkçe",
      h1b: "Türkiye'de Bir Yolculuk Gibi",
      desc: "Alterna Turkish - A1–C1 seviyelerinde bir rota, gerçek hayat senaryoları, konuşma pratiği ve Ortam topluluğu. Bir sıkıcı ders kitabı yerine.",
      cta1: "Daha Fazla Bilgi",
      cta2: "AI Demosu",
    },
    problem: {
      badge: "Sorun",
      title: "Öğrenciye dil",
      accent: "bir ders kitabı gibi veriliyor, bir ortam gibi değil",
      desc: "Uygulamalar, kurslar ve özel öğretmenler var - ama çoğu öğrenci asla akıcı konuşmaya başlamıyor. Özellikle Türkçe bir not için değil, hayat için gerektiğinde: taşınma, okul, iş, ev kiralamak.",
      points: [
        { title: "Uygulamalar kelime verir, ortam vermez", desc: "Alıştırmalar ve oyunlaştırma, gerçekten konuşmak isteyeceğiniz canlı bir dil ortamı yaratmaz.", icon: BookOpen },
        { title: "Özel öğretmen sonucu bir piyango", desc: "Pratik vardır, ama kalite ve sonuç tamamen o öğretmene bağlıdır.", icon: Users },
        { title: "Ücretsiz içerik dağınıktır", desc: "YouTube, Instagram ve Telegram faydalıdır ama net bir öğrenim rotasına dönüşmez.", icon: Globe },
      ],
    },
    concept: {
      badge: "Çözümümüz",
      title: "Türkçe",
      accent: "Türkiye'de Bir Yolculuk Gibi",
      desc: "Her seviye bir şehre ve gerçek hayat senaryolarına bağlıdır - kafedeki ilk cümlelerden kültür üzerine tartışmaya kadar. Alterna; App Store ve Google Play için tam donanımlı bir uygulamadır ve travel-quest'i, AI asistanını, kültür bloğunu ve Ortam'ı tek bir ilerleme pasaportunda birleştirir - Türkçeyi bir kursa değil, bir maceraya dönüştürür.",
    },
    levels: [
      { code: "A1", city: "İstanbul", desc: "Cümleler, kafeler, ulaşım", icon: Building2 },
      { code: "A2", city: "İzmir", desc: "Alışveriş, ev, şehir hayatı", icon: Coffee },
      { code: "B1", city: "Antalya", desc: "Üniversite, kira, iş", icon: Map },
      { code: "B2", city: "Ankara", desc: "Belgeler, mülakatlar", icon: Briefcase },
      { code: "C1", city: "Samsun", desc: "Kültür, tartışma, akıcılık", icon: Landmark },
    ],
    usp: {
      badge: "UTP",
      tagline: "Türkçe, sıkıcı bir ders kitabı değil, Türkiye'de bir yolculuk gibi",
      formula: ["Türkçe öğrenimi", "Travel rotası", "Gerçek hayat senaryoları", "Konuşma topluluğu"],
      result: "Alterna Turkish",
    },
    tabs: {
      labels: ["Pasaport", "AI Asistanı", "Ortam", "Kültür Bloğu"],
      passport: {
        title: "ALTERNA PASAPORT",
        sub: "Travel-Quest • Türkiye",
        cities: "3/5 ana şehir tamamlandı",
        progressLabel: "Genel ilerleme",
        stampsLabel: "PULLAR / ŞEHİR DAMGALARI",
        badgesLabel: "ROZETLER & BAŞARIMLAR",
        badges: [
          { name: "Kaşif", desc: "İlk şehri tamamla", locked: false, icon: Map },
          { name: "Seyyah", desc: "3 şehri tamamla", locked: false, icon: Compass },
          { name: "Kültür Elçisi", desc: "Tüm A seviyelerini bitir", locked: false, icon: Sparkles },
          { name: "Diplomat", desc: "B1 seviyesine ulaş", locked: true, icon: Users },
          { name: "Uzman", desc: "B2 seviyesine ulaş", locked: true, icon: GraduationCap },
          { name: "Usta", desc: "Tüm şehirleri tamamla", locked: true, icon: Trophy },
        ],
      },
      ai: {
        title: "AI Pratiği Nasıl Çalışacak",
        desc: "Fikir: öğrenciler seviyeye özel sanal karakterlerle konuşarak hata yapma korkusu olmadan gerçek senaryoları prova eder. Aşağıda interaktif bir konsept önizlemesi var - bir seviye seçin ve Türkçe bir şeyler yazın.",
        langNameForAI: "Turkish",
        roles: [
          { code: "A1", city: "İstanbul", role: "Simitçi", greetingTr: "Merhaba! Simit ister misin?", greeting: "Merhaba! Simit ister misin?" },
          { code: "A2", city: "İzmir", role: "Kafe Garsonu", greetingTr: "Hoş geldiniz! Ne içmek istersiniz?", greeting: "Hoş geldiniz! Ne içmek istersiniz?" },
          { code: "B1", city: "Antalya", role: "Tur Rehberi", greetingTr: "Bugün hangi tarihi yerleri görmek istersiniz?", greeting: "Bugün hangi tarihi yerleri görmek istersiniz?" },
          { code: "B2", city: "Ankara", role: "İş Ortağı", greetingTr: "Toplantıya başlayalım mı? Projenizden bahseder misiniz?", greeting: "Toplantıya başlayalım mı? Projenizden bahseder misiniz?" },
          { code: "C1+", city: "Kapadokya / Karadeniz", role: "Yerel Sakin", greetingTr: "Bu bölgenin kültürü hakkında ne düşünüyorsun?", greeting: "Bu bölgenin kültürü hakkında ne düşünüyorsun?" },
        ],
        inputPlaceholder: "Türkçe yanıt verin...",
        send: "Gönder",
        correctionLabel: "Düzeltme:",
        thinking: "Yazıyor...",
        sendError: "Yanıt alınamadı. Lütfen tekrar deneyin.",
      },
      community: {
        title: "Ortam - Türkçenin Hayatın Bir Parçası Olduğu Ortam",
        desc: "Konuşma kulüpleri, voice practice, movie nights ve buddy system, gerçek sorunu çözer: 'Dil öğreniyorum ama konuşacak kimsem yok.'",
        mapTitle: "Dünya Genelinde Öğrenciler",
        mapHint: "Haritada bir noktaya tıklayın",
        liveTag: "Altyapı pilot modda zaten kuruldu",
        cards: [
          { title: "Speaking Club", desc: "Google Meet'te canlı pratik", icon: Video },
          { title: "Movie Nights", desc: "Filmlerden cümle ve diyalog analizi", icon: Film },
          { title: "Buddy System", desc: "Sürekli bir pratik ortağı", icon: Handshake },
          { title: "Notion Veritabanı", desc: "Eşleştirme ve ilerleme takibi", icon: Database },
        ],
        tableTitle: "Öğrenci Veritabanı & Networking",
        tableSub: "Sistem önizlemesi",
        cols: ["Öğrenci", "Konum", "Seviye", "İlgi Alanları"],
        rows: [
          { name: "Elena V.", loc: "Moskova", level: "A2", interest: "Seyahat, edebiyat" },
          { name: "John D.", loc: "Londra", level: "B1", interest: "Bilişim, tarih" },
          { name: "Aigerim S.", loc: "Almatı", level: "B2", interest: "Sinema, startuplar" },
          { name: "Carlos M.", loc: "São Paulo", level: "A1", interest: "Müzik, futbol" },
          { name: "Fatima Z.", loc: "Kahire", level: "B1", interest: "İş, seyahat" },
          { name: "Yuki T.", loc: "Tokyo", level: "A2", interest: "Anime, dil değişimi" },
          { name: "Emre K.", loc: "Berlin", level: "C1", interest: "Kültür, diplomasi" },
          { name: "Sarah W.", loc: "Sidney", level: "A1", interest: "Seyahat, fotoğrafçılık" },
        ],
        ctaAll: "Tüm Ağı Gör",
      },
      blog: {
        badge: "Kültür Bloğu",
        title: "Türkiye'yi İçeriden Keşfet",
        desc: "Dil öğrenmek sadece ezber değildir. Entegre 'Kültür Bloğu' ülkenin mirasını, coğrafyasını ve geleneklerini tanıtarak, yurt dışından gelenlerin topluma derinlemesine entegrasyonunu sağlar.",
        categories: [
          {
            title: "Tarih ve Miras",
            desc: "Osmanlı İmparatorluğu'ndan Cumhuriyet'e, antik şehirlerden müzelere tarihi bir yolculuk.",
            topics: ["Topkapı Sarayı'nın Sırları", "Antik Efes Rehberi", "Ayasofya'nın Hikayesi"],
            icon: Landmark,
          },
          {
            title: "Gelenekler ve Kültür",
            desc: "Türk halkının günlük yaşamı, misafirperverlik ve asırlık gelenekler.",
            topics: ["Türk Kahvesi Ritüeli", "Geleneksel Hamam", "Nazar Boncuğu"],
            icon: Coffee,
          },
          {
            title: "Coğrafya ve Doğa",
            desc: "Kapadokya'nın kayalıklarından Karadeniz'in yeşil yaylalarına uzanan rotalar.",
            topics: ["Kapadokya'da Sıcak Hava Balonları", "Pamukkale Travertenleri", "Boğaz'ın Sırları"],
            icon: Mountain,
          },
          {
            title: "Mutfak ve Gastronomi",
            desc: "Dünyaca ünlü Türk mutfağı: kebaptan sokak lezzetlerine.",
            topics: ["Bölgesel Kebap Çeşitleri", "Baklava ve Lokumun Hikayesi", "Sokak Lezzetleri Rehberi"],
            icon: UtensilsCrossed,
          },
        ],
      },
    },
    moat: {
      badge: "Rakiplerden Farkımız",
      title: "Duolingo, Babbel veya Preply'yi Kopyalamıyoruz",
      desc: "Alterna, diğer ürünlerin ayrı ayrı sunduğu şeyleri bir araya getiriyor.",
      points: [
        { title: "Dil uygulamaları (Duolingo, Babbel)", desc: "Alıştırmalara odaklanır. Alterna, dili hayatta kullanmaya odaklanır.", icon: Rocket },
        { title: "Özel ders platformları (Preply)", desc: "Tek tek dersler sunar. Alterna; rota, materyaller, speaking club ve topluluk sunar.", icon: Users },
        { title: "Klasik kurslar", desc: "Kuru dilbilgisi. Alterna; şehir, durum, cümle, pratik ve sonuç sunar.", icon: BookOpen },
        { title: "Ücretsiz içerik (YouTube, Instagram, Telegram)", desc: "Faydalı ama dağınık bir kaos. Alterna bunu net bir rotaya dönüştürür.", icon: Globe },
      ],
      positioning: {
        conclusion: "Alterna'nın, Türkçe öğrenimi ve ülkeyi tanıma konusunda en iyi EdTech ve TravelTech uygulaması olma potansiyeli var.",
      },
    },
    validation: {
      badge: "Talep Onayı",
      value: "%85",
      prefix: "Türkçe öğrenenler arasında yaptığımız son ankete göre,",
      text: "katılımcı Travel-Quest konseptini ilgi çekici ve son derece motive edici buluyor.",
      methodology: "Anket, Telegram kanalımızda ve Threads uygulamasında yürütülen bir pazarlama araştırması kapsamında yapılmıştır.",
    },
    status: {
      badge: "Şu An Nasıl Çalışıyoruz",
      title: "Format Doğrulama Aşamasında MVP",
      desc: "Bu aşamanın amacı formatı doğrulamak, ilk öğrencileri kazanmak, geri bildirim toplamak ve ödeme isteğini onaylamaktır.",
      items: [
        { title: "Notion / PDF Materyalleri", desc: "A1–B1 rotaları zaten hazır", icon: BookOpen },
        { title: "My Daily Turkish", desc: "Günlük pratik formatı", icon: CalendarDays },
        { title: "From Movies", desc: "Filmler ve dizilerle dil öğrenimi", icon: Film },
        { title: "Speaking Club", desc: "Google Meet'te canlı pratik", icon: Mic },
        { title: "Telegram Ekosistemi", desc: "Kanal, sohbet ve bot", icon: Send },
        { title: "Instagram & Threads", desc: "İçerik ve kitle erişimi", icon: MessageSquare },
      ],
    },
    team: {
      badge: "Ekip",
      title: "Sıfırdan Ürün Geliştirmiş Bir Ekip",
      desc: "İlk proje değil, ve sadece teori de değil.",
      members: [
        {
          name: "Timur Akhmetov",
          role: "Kurucu & CEO",
          education: "Elektrik-Elektronik Mühendisliği, Akdeniz Üniversitesi · 2022 - Devam ediyor · Antalya",
          highlightTitle: "Teknoloji ürünleri geliştirme deneyimi",
          highlightDesc: "e-Agro PRO'nun kurucusu (B2B tarım pazaryeri, 11/2025'ten beri) - iş modelini ve teknik mimariyi kendisi kurdu. Ayrıca yabancılara Türkçe ve İngilizce öğretiyor ve IELTS sınavına hazırlık veriyor - Alterna ürününü bir öğretmen olarak içeriden biliyor.",
          languages: [
            { name: "İngilizce", level: "C1/C2" },
            { name: "Türkçe", level: "C2 (akademik)" },
            { name: "Rusça", level: "Anadil" },
            { name: "Kazakça", level: "Anadil" },
          ],
          skills: ["Ürün Yönetimi", "No-Code Geliştirme", "Dijital Pazarlama", "Topluluk Yönetimi"],
          icon: GraduationCap,
          highlightIcon: Rocket,
        },
        {
          name: "Shyngys Narseyit",
          role: "CTO & Lead Developer",
          education: "Robotics & AI, Klagenfurt Üniversitesi (Avusturya) · 2023'ten beri",
          highlightTitle: "Hem veri sistemleri hem de bir kitle inşa etti",
          highlightDesc: "SOLIA'da (Viyana) ve World Olympians Association'da staj yaptı - veri hatları kurdu ve raporlamayı otomatikleştirdi. Aynı zamanda Threads ve TikTok'ta 30.000+ takipçili bir teknoloji kitlesi büyüttü - Ortam'ın dayandığı topluluk odaklı büyüme becerisinin ta kendisi.",
          languages: [
            { name: "İngilizce", level: "C1/C2" },
            { name: "Almanca", level: "A2" },
            { name: "Rusça", level: "Anadil" },
            { name: "Kazakça", level: "Anadil" },
          ],
          skills: ["Python & ML (PyTorch, TensorFlow)", "Data Engineering", "Teknoloji Kitlesi Büyütme", "Full-Stack & AI Entegrasyonları"],
          icon: Cpu,
          highlightIcon: TrendingUp,
        },
      ],
    },
    cta: {
      title: "Vizyonumuzu Birlikte Büyütelim",
      desc: "Alterna EdTech ekosistemini geliştirmek, yatırım fırsatlarını değerlendirmek veya mentorluk yapmak için bize ulaşın.",
      phone: "Ara",
      telegram: "Telegram'dan Ulaşın",
      whatsapp: "WhatsApp'tan Yazın",
      email: "E-posta",
    },
    footer: "© 2026 ALTERNA EDTECH. Tüm hakları saklıdır.",
  },
};

/* ================================ contact links ================================ */
const PHONE_DISPLAY = "+7 775 888 09 10";
const WA_LINK = "https://wa.me/77758880910";
const TG_LINK = "https://t.me/timaxmetov";
const MAIL_LINK = "mailto:tima.axmetov2004@gmail.com";
const TEL_LINK = "tel:+77758880910";

/* ================================ navigation targets ================================ */
// index matches t.nav order: Problem, Solution, Passport, Ortam, Why Us, Team
const NAV_TARGETS = [
  { id: "section-problem", tab: null },
  { id: "section-concept", tab: null },
  { id: "section-product", tab: 0 },
  { id: "section-product", tab: 2 },
  { id: "section-moat", tab: null },
  { id: "section-team", tab: null },
];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ================================ small pieces ================================ */
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(22px)",
      transition: `opacity .7s ease ${delay}s, transform .7s ease ${delay}s`,
    }}>{children}</div>
  );
}

function Badge({ children, tone = "pink" }) {
  const tones = {
    pink: { bg: C.redPale, fg: C.red },
    dark: { bg: C.badgeDarkBg, fg: C.badgeDarkFg },
    blue: { bg: C.bluePale, fg: C.blue },
    green: { bg: C.greenPale, fg: "#0E9E68" },
  };
  const s = tones[tone];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 7, background: s.bg, color: s.fg,
      padding: "7px 16px", borderRadius: 999, fontSize: 12.5, fontWeight: 700, letterSpacing: 0.3,
    }}>{children}</span>
  );
}

function SectionTitle({ badge, title, accent, desc, badgeTone, dark }) {
  return (
    <div style={{ maxWidth: 640, margin: "0 auto 36px", textAlign: "center" }}>
      {badge && <div style={{ marginBottom: 16 }}><Badge tone={badgeTone}>{badge}</Badge></div>}
      <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 32, lineHeight: 1.2, color: dark ? "#fff" : C.ink }}>
        {title} {accent && <span style={{ color: C.red }}>{accent}</span>}
      </div>
      {desc && <div style={{ fontSize: 15, color: dark ? "#AEB3C2" : C.gray, marginTop: 12, lineHeight: 1.6 }}>{desc}</div>}
    </div>
  );
}

/* =================================== app =================================== */
/* ============================ live AI language assistant ============================ */
function AiAssistant({ lang, title, desc, roles, labels }) {
  const [levelIdx, setLevelIdx] = useState(0);
  const [chats, setChats] = useState({});
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef(null);
  const level = roles[levelIdx];
  const history = chats[levelIdx] || [];

  useEffect(() => {
    setError("");
    setChats((prev) => {
      if (prev[levelIdx]) return prev;
      return {
        ...prev,
        [levelIdx]: [{ role: "assistant", text: level.greetingTr, translation: lang === "tr" ? "" : level.greeting, correction: "" }],
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [levelIdx]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [history.length, loading]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const nextHistory = [...history, { role: "user", text }];
    setChats((prev) => ({ ...prev, [levelIdx]: nextHistory }));
    setLoading(true);
    setError("");
    try {
      const system = `Sen "${level.role}" karakterisin, ${level.city} şehrinde geçen bir Türkçe öğrenme rol yapma simülasyonundasın. Öğrencinin Türkçe seviyesi ${level.code} (CEFR).
Kurallar:
- Karakterinden hiç çıkma; sıcak, gerçekçi ve kısa konuş.
- Cümleleri ${level.code} seviyesine uygun kur: A1/A2 çok kısa ve basit kelimeler, B1/B2 orta uzunlukta cümleler, C1+ doğal ve deyimsel bir dil kullan.
- Yanıtın en fazla 1-3 cümle olsun.
- Öğrencinin son mesajında belirgin bir dil bilgisi hatası varsa kısaca ve nazikçe düzelt; hata yoksa correction alanını boş bırak.
- SADECE şu JSON formatında yanıt ver, başka hiçbir açıklama veya markdown ekleme: {"tr": "Türkçe cevabın", "translation": "${labels.aiLangName} dilinde kısa çevirisi", "correction": "varsa kısa düzeltme, yoksa boş string"}`;

      const apiMessages = nextHistory.map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.text }));

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-6", max_tokens: 1000, system, messages: apiMessages }),
      });
      const data = await response.json();
      const raw = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n");
      const cleaned = raw.replace(/```json|```/g, "").trim();
      let parsed;
      try { parsed = JSON.parse(cleaned); } catch { parsed = { tr: raw || "...", translation: "", correction: "" }; }
      setChats((prev) => ({
        ...prev,
        [levelIdx]: [...nextHistory, {
          role: "assistant",
          text: parsed.tr || "...",
          translation: lang === "tr" ? "" : (parsed.translation || ""),
          correction: parsed.correction || "",
        }],
      }));
    } catch (e) {
      setError(labels.sendError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ai-columns" style={{ display: "grid", gridTemplateColumns: "1fr 1.15fr", gap: 20, maxWidth: 980, margin: "0 auto" }}>
      <div>
        <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 20, marginBottom: 10 }}>{title}</div>
        <div style={{ fontSize: 13.5, color: C.gray, lineHeight: 1.6, marginBottom: 18 }}>{desc}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {roles.map((r, i) => (
            <button key={i} onClick={() => setLevelIdx(i)} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 14, cursor: "pointer",
              textAlign: "left", border: `1px solid ${i === levelIdx ? C.red : C.border}`, background: i === levelIdx ? C.redPale : "#fff",
            }}>
              <div style={{ width: 30, height: 30, borderRadius: 9, flexShrink: 0, background: i === levelIdx ? C.red : "#EEF0F4", color: i === levelIdx ? "#fff" : C.gray, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800 }}>{r.code}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13.5, color: C.ink }}>{r.city}</div>
                <div style={{ fontSize: 11.5, color: C.gray }}>{r.role}</div>
              </div>
              <ChevronRight size={15} color={i === levelIdx ? C.red : C.grayLight} />
            </button>
          ))}
        </div>
      </div>

      <div style={{ background: C.navy, borderRadius: 22, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 18px", borderBottom: `1px solid ${C.navyBorder}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: C.navyCard, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Bot size={16} color={C.red} />
            </div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 13.5 }}>{level.role}</div>
              <div style={{ color: "#8B92A5", fontSize: 10.5, letterSpacing: 0.3 }}>{level.city.toUpperCase()} • {level.code}</div>
            </div>
          </div>
          <Badge tone="blue"><Sparkles size={11} /> Claude</Badge>
        </div>

        <div ref={scrollRef} style={{ padding: 20, minHeight: 220, maxHeight: 320, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
          {history.map((m, i) => (
            <div key={i} style={{ alignSelf: m.role === "user" ? "flex-end" : "flex-start", maxWidth: "85%" }}>
              <div style={{
                background: m.role === "user" ? C.red : "#fff", color: m.role === "user" ? "#fff" : C.ink,
                borderRadius: m.role === "user" ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
                padding: "11px 15px", fontSize: 13.5, lineHeight: 1.5,
              }}>
                {m.text}
              </div>
              {m.translation && (
                <div style={{ fontSize: 11.5, color: "#8B92A5", marginTop: 4, fontStyle: "italic", padding: "0 4px" }}>{m.translation}</div>
              )}
              {m.correction && (
                <div style={{ fontSize: 11.5, color: "#F2B84B", marginTop: 4, padding: "0 4px" }}>
                  <strong>{labels.correctionLabel}</strong> {m.correction}
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div style={{ alignSelf: "flex-start", display: "flex", alignItems: "center", gap: 8, color: "#8B92A5", fontSize: 12.5 }}>
              <Loader2 size={14} className="spin-loader" style={{ animation: "spin 0.8s linear infinite" }} /> {labels.thinking}
            </div>
          )}
          {error && <div style={{ color: "#FF8A8A", fontSize: 12 }}>{error}</div>}
        </div>

        <div style={{ padding: "12px 16px", borderTop: `1px solid ${C.navyBorder}`, display: "flex", gap: 8 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") sendMessage(); }}
            placeholder={labels.inputPlaceholder}
            disabled={loading}
            style={{
              flex: 1, background: C.navyCard, border: "none", borderRadius: 999, padding: "10px 16px",
              fontSize: 12.5, color: "#fff", outline: "none",
            }}
          />
          <button onClick={sendMessage} disabled={loading || !input.trim()} style={{
            width: 40, height: 40, borderRadius: "50%", border: "none", flexShrink: 0,
            background: loading || !input.trim() ? C.navyCard : C.red, color: "#fff", cursor: loading || !input.trim() ? "default" : "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================ interactive Ortam student map ============================ */
// Equirectangular projection (lon/lat -> x/y) over a 1000x380 viewBox (lat ~78..-58).
// x = (lon+180) * (1000/360); y = (78-lat) * (380/136)
const STUDENT_COORDS = [
  { x: 604, y: 62 },  // Moscow
  { x: 500, y: 74 },  // London
  { x: 713, y: 97 },  // Almaty
  { x: 370, y: 284 }, // São Paulo
  { x: 587, y: 134 }, // Cairo
  { x: 888, y: 118 }, // Tokyo
  { x: 537, y: 71 },  // Berlin
  { x: 919, y: 313 }, // Sydney
];
// Hub sits at Istanbul's real coordinates - Alterna/Ortam's home base.
const HUB = { x: 580, y: 103 };

// Simplified, illustrative continent silhouettes on the same projection (not survey-accurate coastlines).
const CONTINENTS = [
  "0,25.2 22.6,31 14.9,37.4 3.7,33.2",
  "995.3,38.9 982.4,45.7 960.7,49.8 952.9,61 940.4,70 935.4,57.7 953.5,43.4 930.7,52.7 895,53 885.6,66.3 884.9,86.6 869.2,98.4 860.3,103.7 853.8,108.4 858.6,119.9 852.4,114.9 847.2,111.9 846.5,107.1 839.4,105 826.5,109.7 839.9,113.3 834,121.9 839.1,134.6 825.8,151.9 810.7,157.7 800.1,157.7 800.7,173 792.1,193.9 782.5,182.6 775.4,190.1 783.7,200.6 787.3,208.5 781.6,210.2 776.9,198.8 772.9,192.9 771.6,176.5 761.6,173.1 755.8,158.7 749.6,156.4 741.6,157.9 728.3,171.7 721.8,184.3 716.5,194.9 707.3,178.8 701.7,158.3 687.3,151 662.6,146.4 648.6,143 634.9,134.3 636.9,141.2 640.7,148.1 642.7,149.1 650,150.5 656.3,146.1 664.4,153.7 662.5,160.9 657.2,166 652.2,170.6 642.1,175.5 629.8,180.5 622.7,182.8 618.9,175.3 617.4,169.1 608.4,156.5 603.4,147.9 596.6,138 594.2,140.7 592.6,140.5 601.9,155.9 605.2,166.6 617.4,180.7 620.8,186.4 632,186.8 640.9,184.4 640.4,192.2 622.4,215 611.8,225.1 607.8,236 611,246.2 613.3,259 599.7,270.6 598.8,279.7 595,287.3 590.2,297 583.5,305 569.9,312.4 555.8,315.2 550.7,312.6 547.4,301.4 540,284.6 532.8,268.4 535.4,254.6 536.4,245.2 534.2,235 524.4,221 527.2,209.4 519.7,205.5 509.9,200.5 492.1,204 479.1,205.8 467.5,198.8 460.2,190 455.3,185.7 452.4,177.8 454.8,170 452.7,158.1 458.1,149.4 464.9,139.6 474.2,126.9 485.6,118 501.4,116.5 521.5,114.9 530.8,114.8 530.2,123.6 542.3,127.8 555.1,129.2 566.5,128.5 580.3,131.7 591.6,131.3 597.1,126.2 600.4,117.9 588.1,115.6 575.1,112.7 586.5,103.1 609.8,103.1 611,96.6 608.7,86.5 597.1,88.6 592.6,93.4 588.2,88.5 580.1,92.4 580,103.2 570.7,103.8 562.9,105.5 566.8,112.7 559.2,112.8 553.9,105.5 552.4,99.8 541.4,92.9 538.1,90.8 537.6,96.2 548.7,103.7 545.7,106.7 544.1,109.7 539.1,104 527,94.9 508.6,97.6 500.3,105.8 490.5,115.5 481.9,114.7 474.2,110.8 475,101.9 485,96.2 491.8,85 497.3,80.1 516.9,68.4 523.7,64.4 527.2,57.4 528.8,60.9 533.2,66.5 551.7,65.2 559.9,57.5 566.8,55.2 580.9,50.2 559.2,48.3 570.3,34.8 547.6,46.5 544.1,61.2 528.8,51.8 516.4,43 559.4,21.6 586.4,23.6 614.2,31.3 600.6,38.8 612.3,37 622.7,28.1 633,31.1 652,27.7 668.2,22.8 689.3,24.2 694.3,13.9 701.6,25.1 706.1,29.9 703.1,18.3 712.1,19.1 728.5,11.6 750.7,6.6 780.7,3.2 800.4,3.6 806,9.8 821,11.9 852.7,12.4 871.8,18.5 915.3,16.2 943.6,23.1 974.5,25.1",
  "248.5,23.8 257.4,30.2 270.5,23.3 268.5,32.4 257.4,36.9 241.2,44.6 242.3,56.3 260.9,62.2 271.9,69.1 278.3,65.2 285.3,55.7 289.7,43.9 301.7,47.1 316.1,53.7 329.5,58.8 341.8,67.7 341.3,74.3 315.6,77.6 304.8,86.7 320,86.6 332.1,88.6 316.3,96.1 314,92.7 303.3,99.7 305.7,101.6 295.3,103.6 294.6,104.1 291.1,108.3 290.6,111.7 287.9,108.6 289,114.8 283.2,123.1 274.1,130.1 276.3,139.6 274.5,147.5 269.8,140 263.1,135 252.3,133.2 250.6,136.1 241,134.7 229.5,141.4 230.2,145.7 229.5,158.1 236.6,166.1 247.9,164.1 254,157.9 256.6,163 254.7,166.2 254.7,170.1 253,173.6 256.6,173.6 260.8,173.5 265.2,173.6 269,176 267.9,181.3 267.6,185.4 270.7,191.2 273.8,193.4 280.5,191.2 286.6,193.8 291.9,187 300.7,183.2 300.1,186 302.7,190.4 305.7,184 316,188.2 324.8,188 331.5,194 337.6,198.8 347.1,201.1 356.5,206.3 359.2,217.3 370.6,220.6 388.9,226 402.1,233.2 395.3,251.9 391.2,266 384,280.4 370.9,285.3 364.2,298.1 353.6,310.7 341.3,314.1 340.7,318.5 326.8,326.4 322.9,333 323.7,336.9 315.3,343.8 316.7,352.4 310.7,364.2 302.8,368.4 291.7,360.6 289.9,348.3 295.3,339.1 295.8,324.9 300.9,304.3 304.4,284 296,263.7 285.8,252.1 274.3,235.1 278.4,225.4 276.2,220.5 281,214.1 284.7,208.7 285.2,201.6 282.1,194.5 277.3,194.7 275.3,197.8 271.9,195.1 267.5,193.8 264.9,191.1 262.1,190.2 261.9,187 256.8,181.4 255.8,181.2 249.7,179.6 239.2,173.4 229.8,173.5 216.9,167.9 207,162.2 206.7,156.8 198.9,147.6 192.7,140.1 186.6,134.1 180.7,130.2 184.9,137.4 188.2,142 192.6,150 194.4,154.2 188.5,146.8 182,142.1 182.9,138.1 174.6,127 169.2,122.7 159.6,113 154.5,105.3 155.3,87 159.5,86.3 151,77.1 140.8,68.3 129.1,58.2 111.5,51.6 88.3,48.4 78.6,52.7 78.1,48.3 65.8,57.5 54.8,62.5 44.9,64.2 59.2,58.6 59.7,53.7 51.8,54 42.6,49.5 41.9,42.9 53.4,39.8 48.7,37.6 33,34.5 50.9,33.2 38.3,25.5 53,21.1 72.5,19.9 90,21.8 113.6,23.8 130.8,23.7 146,21.3 159.2,22.8 183.6,26.8 197.6,29.7 207.4,26.4 226.5,28.5 237,27.8 235.5,17",
  "898.8,256.4 902.5,258.7 904.1,263.4 906,267.6 909.6,272.4 914.7,277.3 918,281 921.1,285.2 925.4,290.8 926.6,296.5 925.2,302.7 921.4,310.3 918.6,316.2 916.5,321.6 912,323.6 904.1,325.8 901.3,324.4 894.9,325.2 888.9,322.5 886.3,317.8 882.5,315.9 882,313.3 880.5,312.2 875.6,314.3 872.5,309.7 864.8,305.9 853.1,308.1 845.1,310 841.1,312.7 834.9,312.7 829.2,315 824,315.8 819.6,311.9 821.3,309.9 819.9,303.4 818.4,297.6 815.2,292.1 815.1,289.5 817.3,290 815,286.1 815.9,280.7 818.5,278.9 824.2,275.8 828.4,274.9 831.3,273.7 837.9,270.2 839.8,266.2 844.1,265.6 845.2,263.6 847.7,259 850.3,258 855,257.8 860.1,259.8 862.1,255.3 864.5,252 868.2,250.4 871,250.9 875.8,252.2 879.1,251.1 878.6,255.1 877.2,257.7 880.7,262.3 885,264.9 889.5,267.4 892.4,263.7 893.2,258.6 894,253.5 894.8,249.6 896.7,249.1 897.7,252.4 898.8,256.4",
  "424.7,-15.4 426.3,-12 422.6,-11.5 438.7,-10.4 464.5,-10.4 453.2,-6.6 447.5,-3.9 444.3,2.9 445.6,7.7 440,10.5 434.5,13.1 432.6,15.1 438.5,18.2 432.5,20 434.1,21.8 422.9,26.6 408.9,28.7 393.4,34.4 387,38.7 382.2,45 375.6,50.2 361.4,43.6 354.8,35.8 350.1,30.2 358.7,22.6 351.5,24.4 349,20.1 350,18 348,15.1 340.8,9.2 329.8,5.3 306.5,4.5 314.5,1.7 296.8,-1.2 311,-5.9 327.1,-9.3 341.1,-11.7 366.7,-11.4 369.7,-11.7 389.2,-14.5 424.7,-15.4",
  "872.6,221.2 878.6,224.4 888.7,224.7 903.5,230.2 910.8,236.4 913.1,243.4 915.9,245.5 916.1,247 907.1,242.9 898,241 891.8,243.4 882.3,241.4 883.1,233 870.5,229.2 866.6,225.8 867.3,224.1 866.3,219.9 872.6,221.2",
  "639,255.8 639.4,262.6 638.3,265.1 634.9,275.2 628.6,288.3 621.6,286.3 620.6,277.6 623.5,272.2 623.1,265 627.4,262.1 633.3,257.3 635.7,252.8",
  "827.4,212.8 826.3,217.7 822.6,229.2 816,227.5 808.5,226.5 803,219.2 806.7,213.3 810.5,209.9 818.3,204.2 825.4,198.6 831.1,202.8 827.4,206.4",
  "847.9,214 836.3,216.9 837.4,220.6 840,222.2 842.1,231 840.9,230.4 835.8,228 834.5,233.4 831.9,227.7 831.5,221.7 838,215.1",
  "491.7,54.1 493.8,59 498.8,65.8 504.3,72.4 497.8,76.1 487.4,77.3 490.5,74.3 486.8,70.3 489.9,65.3 486,62.1 483.9,56.4",
  "278.7,154.3 283.4,155.7 290,159.2 293.6,161.9 284,162.5 282,159.2 277.2,157 272.8,154.7 266.5,156.7 266,154.9 271.5,153.1",
  "891.6,114.2 889.6,119.8 875.3,123.4 863.8,123.3 863,131.2 859.5,124.9 868.4,118.9 879.8,113.7 889,107.7 894.2,106.2",
  "985,319 988.4,320.8 994.5,322.9 994.4,327.4 991.3,329.9 986.3,333.7 985.8,329.4 985.4,324.2 984.2,320 980.6,314.2",
  "298.4,162.4 303.3,162.4 307.7,164 310.2,165.9 305.7,166.5 302.8,166.9 300.8,167.5 294.7,167.6 296,166.2 297.8,163.5",
  "793.9,234.3 785,229.7 778.2,219.8 773.9,212.8 764.9,204 770.8,203.3 779.6,212.1 786.3,216.4 789.9,221 793.4,224.7",
  "837,166.2 839.8,167 839.6,172.5 838.1,177.9 844,181 842.5,181.5 839,179.4 836.1,177.4 833.5,176.1 834.1,173.1",
  "344.1,76.3 345.9,78.4 348.7,79.5 352.5,81.9 351.3,87.7 349.3,84.5 346.4,85.5 334.9,84.1 337.8,80.7 344.8,73.7",
  "980.6,332.3 984,333.5 981.2,338 978.6,340.5 973.9,346.2 967.8,348.2 962.5,346.1 969.3,340.7 975.3,336.7 978,332.4",
];

// Simplified Turkey silhouette + real lon/lat-projected city positions, viewBox 0 0 600 300.
const TURKEY_OUTLINE = "481,73.2 489.1,75.4 498.1,73.8 509.7,75.5 513.4,71.5 518.3,71.3 527.3,78.1 529.8,80.7 533.9,83.1 538.8,84.8 541.1,88.5 546.4,94.8 542.6,104.1 543.8,107.9 546.1,114.1 555.7,118.1 567.5,118.6 578.5,127.4 577.2,128 569.1,128.5 562.7,136.6 556.5,138 557.9,141.9 560.9,145.2 560.6,150.4 563.2,157.4 564.2,165.8 568.4,167.7 566.9,170.7 565.4,175.1 562.2,181.9 572.2,186 571.8,189.2 572.7,195.2 579.2,199.6 578.5,203.6 573.6,203 567.5,206.5 562,207.9 561.3,200.8 557.5,198.9 545.9,201.5 534.8,198.9 528.4,197.2 517.9,197.5 506.5,205 503.1,199.8 492.4,203.6 476,206.1 464.6,205 436.4,213.4 416.7,217.8 399,217.4 387.6,211.9 373.3,214.4 361.9,217.9 348.2,218.6 339.5,214.4 334.1,217.2 335.3,231.2 328.8,232.1 323.7,239 315.2,240.9 312.9,233.4 317.2,222.5 320.3,212.7 310.3,214.9 305,218.6 284.7,216.5 274.4,214.7 247.3,232.7 229.5,235.1 212.6,235.2 197.2,222.2 173.9,213.6 154.2,214.3 150.2,230.1 143.7,229 127.5,233.5 110.3,222.6 108.1,217.4 101.4,218 82.9,217.7 77.4,218.1 66.7,218 63.7,215.5 77.2,213.3 84.3,207.4 56.4,208.8 56.1,204.5 62.6,200.8 53.6,196.6 49.1,188.6 54.7,181.9 43.5,176.7 35.7,173.1 30,172 29.6,167.3 28.5,159.7 34.8,161.7 37.3,168.3 40.2,166.7 51.3,164.8 41,159.6 40.8,156.3 44.7,150.4 41.3,148 38.6,140.7 44.4,133 31.6,132.9 20,132.9 22.6,118.8 39.3,106.5 55.5,104.9 68.9,108.7 69,104.2 76.6,103.9 75.9,107.5 99,106.9 106.1,104.6 105.6,99.7 132.2,96.5 117.8,94.3 108.3,88.4 111.3,82 147.2,82.7 180.4,79.1 212.8,64.5 237.9,58.2 291,57.9 290,62 303.1,69.7 321.6,75.9 331.5,80.8 339.5,77.8 369.1,86.2 392.8,90.5 430.1,89.1 443.8,89.8 464.6,82.3";
const TURKEY_CITY_COORDS = [
  { x: 106.2, y: 88.4 },  // Istanbul - A1
  { x: 51.3, y: 165.7 },  // Izmir - A2
  { x: 158.1, y: 211.3 }, // Antalya - B1
  { x: 222.3, y: 120.5 }, // Ankara - B2
  { x: 326.1, y: 80 },    // Samsun - C1
];

function CommunityTab({ community }) {
  const [selected, setSelected] = useState(0);
  const active = community.rows[selected];

  return (
    <div style={{ maxWidth: 940, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 20, marginBottom: 8 }}>{community.title}</div>
        <div style={{ fontSize: 13.5, color: C.gray, maxWidth: 560, margin: "0 auto", lineHeight: 1.6 }}>{community.desc}</div>
      </div>

      {/* interactive world map */}
      <div style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 20, padding: "20px 20px 8px", marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontWeight: 800, fontSize: 14 }}>{community.mapTitle}</div>
          <div style={{ fontSize: 11.5, color: C.grayLight }}>{community.mapHint}</div>
        </div>
        <svg viewBox="0 0 1000 380" style={{ width: "100%", maxWidth: 480, height: "auto", display: "block", margin: "0 auto" }}>
          {CONTINENTS.map((pts, i) => (
            <polygon key={i} points={pts} fill={C.bluePale} stroke={C.border} strokeWidth="1.5" />
          ))}

          {STUDENT_COORDS.map((p, i) => (
            <path key={`link${i}`}
              d={`M ${p.x} ${p.y} Q ${(p.x + HUB.x) / 2} ${Math.min(p.y, HUB.y) - 30} ${HUB.x} ${HUB.y}`}
              fill="none" stroke={C.red} strokeWidth={selected === i ? 3 : 1.5} strokeDasharray="8 8"
              opacity={selected === i ? 0.85 : 0.18}
            />
          ))}

          <circle cx={HUB.x} cy={HUB.y} r={48} fill={C.red} opacity={0.14}>
            <animate attributeName="r" values="40;58;40" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.22;0.05;0.22" dur="2.4s" repeatCount="indefinite" />
          </circle>
          <circle cx={HUB.x} cy={HUB.y} r={24} fill={C.navy} />
          <text x={HUB.x} y={HUB.y - 34} textAnchor="middle" fontSize="30" fontWeight="800" fill={C.ink} fontFamily="Manrope, sans-serif">Ortam</text>

          {STUDENT_COORDS.map((p, i) => {
            const r = community.rows[i];
            const isSel = selected === i;
            return (
              <g key={i} onClick={() => setSelected(i)} style={{ cursor: "pointer" }}>
                {isSel && (
                  <circle cx={p.x} cy={p.y} r={30} fill="none" stroke={C.red} strokeWidth="3" opacity={0.5}>
                    <animate attributeName="r" values="22;38;22" dur="1.8s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.6;0.05;0.6" dur="1.8s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle cx={p.x} cy={p.y} r={16} fill={isSel ? C.red : C.blue} stroke="#fff" strokeWidth="3" />
                <text x={p.x} y={p.y - 26} textAnchor="middle" fontSize="26" fontWeight={isSel ? "800" : "600"} fill={isSel ? C.red : C.gray}>{r.loc}</text>
              </g>
            );
          })}
        </svg>

        {active && (
          <div style={{ display: "flex", alignItems: "center", gap: 14, borderTop: `1px solid ${C.border}`, marginTop: 6, padding: "14px 4px 16px", flexWrap: "wrap" }}>
            <div style={{ width: 38, height: 38, borderRadius: 999, background: C.redPale, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: C.red, fontSize: 13, flexShrink: 0 }}>
              {active.name.slice(0, 1)}
            </div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ fontWeight: 700, fontSize: 13.5 }}>{active.name} <span style={{ color: C.gray, fontWeight: 500 }}>· {active.loc}</span></div>
              <div style={{ fontSize: 12, color: C.gray, marginTop: 2 }}>{active.interest}</div>
            </div>
            <Badge tone="blue">{active.level}</Badge>
          </div>
        )}
      </div>

      <div style={{ background: C.navy, borderRadius: 20, padding: 22, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <span style={{ width: 9, height: 9, borderRadius: 999, background: "#16C784", animation: "pulseDot 1.6s infinite" }} />
          <span style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{community.liveTag}</span>
        </div>
        <div className="mv-grid-2col" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
          {community.cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <div key={i} style={{ background: C.navyCard, borderRadius: 14, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
                <Icon size={16} color={C.red} />
                <div>
                  <div style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>{c.title}</div>
                  <div style={{ color: "#8B92A5", fontSize: 10.5 }}>{c.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ background: "#fff", borderRadius: 20, border: `1px solid ${C.border}`, overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 22px" }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15 }}>{community.tableTitle}</div>
            <div style={{ fontSize: 11.5, color: C.gray }}>{community.tableSub}</div>
          </div>
          <button onClick={() => scrollToId("section-contact")} style={{
            display: "inline-flex", alignItems: "center", gap: 7, background: C.redPale, color: C.red,
            padding: "7px 16px", borderRadius: 999, fontSize: 12.5, fontWeight: 700, letterSpacing: 0.3,
            border: "none", cursor: "pointer",
          }}>{community.ctaAll}</button>
        </div>
        <div className="table-header-row" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 0.7fr 1.4fr", padding: "10px 22px", fontSize: 10.5, fontWeight: 700, color: C.grayLight, letterSpacing: 0.4, borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}` }}>
          {community.cols.map((c) => <span key={c}>{c.toUpperCase()}</span>)}
        </div>
        <div style={{ maxHeight: 300, overflowY: "auto" }}>
          {community.rows.map((r, i) => (
            <div key={i} onClick={() => setSelected(i)} className="mv-grid" style={{
              display: "grid", gridTemplateColumns: "1.2fr 1fr 0.7fr 1.4fr", padding: "14px 22px", fontSize: 13, alignItems: "center",
              borderBottom: i < community.rows.length - 1 ? `1px solid ${C.border}` : "none", cursor: "pointer",
              background: selected === i ? C.bg : "transparent", rowGap: 4,
            }}>
              <span style={{ fontWeight: 700 }}>{r.name}</span>
              <span style={{ color: C.gray }}>{r.loc}</span>
              <span><Badge tone="blue">{r.level}</Badge></span>
              <span style={{ color: C.gray }}>{r.interest}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================ interactive Culture Blog diagram ============================ */
const BLOG_NODE_POS = [
  { x: 50, y: 10 },  // top
  { x: 84, y: 50 },  // right
  { x: 50, y: 90 },  // bottom
  { x: 16, y: 50 },  // left
];
const BLOG_NODE_COLORS = (C) => [C.red, C.navy, C.blue, C.redDark];

function CultureBlogTab({ blog }) {
  const [selected, setSelected] = useState(0);
  const colors = BLOG_NODE_COLORS(C);
  const active = blog.categories[selected];
  const ActiveIcon = active.icon;

  return (
    <div style={{ maxWidth: 860, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 20, marginBottom: 8 }}>{blog.title}</div>
        <div style={{ fontSize: 13.5, color: C.gray, maxWidth: 560, margin: "0 auto", lineHeight: 1.6 }}>{blog.desc}</div>
      </div>

      <div style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 22, padding: "26px 22px" }}>
        <div style={{ position: "relative", width: "100%", maxWidth: 460, height: 300, margin: "0 auto" }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
            {BLOG_NODE_POS.map((p, i) => (
              <line key={i} x1="50" y1="50" x2={p.x} y2={p.y}
                stroke={selected === i ? C.red : C.border} strokeWidth={selected === i ? 0.7 : 0.4} strokeDasharray="2.2 2.2" />
            ))}
          </svg>

          <div style={{
            position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)",
            width: 64, height: 64, borderRadius: "50%", background: C.navy, display: "flex",
            alignItems: "center", justifyContent: "center", flexDirection: "column", boxShadow: "0 8px 20px rgba(18,20,28,0.18)",
          }}>
            <BookOpen size={16} color="#fff" />
            <span style={{ color: "#fff", fontSize: 8.5, fontWeight: 700, marginTop: 2 }}>Alterna</span>
          </div>

          {blog.categories.map((cat, i) => {
            const Icon = cat.icon;
            const isSel = selected === i;
            const p = BLOG_NODE_POS[i];
            return (
              <button
                key={i}
                onClick={() => setSelected(i)}
                style={{
                  position: "absolute", left: `${p.x}%`, top: `${p.y}%`, transform: `translate(-50%, -50%) scale(${isSel ? 1.12 : 1})`,
                  width: 74, border: "none", cursor: "pointer", background: "none", padding: 0,
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                  transition: "transform 0.2s ease",
                }}
              >
                <div style={{
                  width: 46, height: 46, borderRadius: "50%", background: colors[i], display: "flex",
                  alignItems: "center", justifyContent: "center", boxShadow: isSel ? `0 0 0 4px ${C.redPale}` : "0 4px 12px rgba(18,20,28,0.12)",
                }}>
                  <Icon size={20} color="#fff" />
                </div>
                <span style={{ fontSize: 11, fontWeight: isSel ? 800 : 600, color: isSel ? C.ink : C.gray, textAlign: "center", lineHeight: 1.25 }}>
                  {cat.title}
                </span>
              </button>
            );
          })}
        </div>

        <div style={{ borderTop: `1px solid ${C.border}`, marginTop: 8, paddingTop: 22, display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: colors[selected], display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <ActiveIcon size={19} color="#fff" />
          </div>
          <div style={{ flex: 1, minWidth: 220 }}>
            <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 15.5, marginBottom: 5 }}>{active.title}</div>
            <div style={{ fontSize: 12.5, color: C.gray, lineHeight: 1.6, marginBottom: 12 }}>{active.desc}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {active.topics.map((topic, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: C.ink }}>
                  <span style={{ width: 5, height: 5, borderRadius: 999, background: C.red, flexShrink: 0 }} />
                  {topic}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AlternaPitch() {
  const [lang, setLang] = useState("tr");
  const [tab, setTab] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = T[lang];

  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: C.bg, color: C.ink, minHeight: "100vh" }}>
      <style>{globalStyle}</style>

      {/* ---------- NAV ---------- */}
      <div style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)", borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "16px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: C.red, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Compass size={17} color="#fff" />
            </div>
            <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 18 }}>Alterna</span>
          </div>
          <div className="desktop-nav-links" style={{ display: "flex", gap: 26 }}>
            {t.nav.map((n, i) => (
              <button key={n} onClick={() => {
                const target = NAV_TARGETS[i];
                if (target.tab !== null) setTab(target.tab);
                scrollToId(target.id);
              }} style={{
                border: "none", background: "none", padding: 0, fontSize: 13.5, color: "#4B5563", fontWeight: 500, cursor: "pointer",
              }}>{n}</button>
            ))}
          </div>
          <div className="desktop-nav-controls" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", background: C.bg, borderRadius: 999, padding: 3, border: `1px solid ${C.border}` }}>
              {["tr", "ru", "en"].map((l) => (
                <button key={l} onClick={() => setLang(l)} style={{
                  border: "none", cursor: "pointer", padding: "5px 11px", borderRadius: 999, fontSize: 12, fontWeight: 700,
                  background: lang === l ? C.red : "transparent", color: lang === l ? "#fff" : "#6B7280",
                }}>{T[l].langName}</button>
              ))}
            </div>
            <div style={{ position: "relative" }}>
              <button onClick={() => setContactOpen((v) => !v)} style={{
                border: "none", cursor: "pointer", background: C.navy, color: "#fff", padding: "10px 18px",
                borderRadius: 999, fontSize: 13.5, fontWeight: 700,
              }}>{t.contactBtn}</button>
              {contactOpen && (
                <>
                  <div onClick={() => setContactOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 40 }} />
                  <div style={{
                    position: "absolute", right: 0, top: 44, background: "#fff", border: `1px solid ${C.border}`,
                    borderRadius: 16, boxShadow: "0 12px 32px rgba(0,0,0,0.12)", padding: 10, width: 220, display: "flex", flexDirection: "column", gap: 6, zIndex: 41,
                  }}>
                    <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={linkRowStyle}><MessageCircle size={16} color={C.green} /> WhatsApp</a>
                    <a href={TG_LINK} target="_blank" rel="noopener noreferrer" style={linkRowStyle}><Send size={16} color={C.blue} /> Telegram</a>
                  </div>
                </>
              )}
            </div>
          </div>
          <button className="mv-hamburger" onClick={() => setMobileMenuOpen((v) => !v)} style={{
            border: "none", background: "none", cursor: "pointer", width: 36, height: 36, alignItems: "center", justifyContent: "center", color: C.ink,
          }}>
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div style={{ borderTop: `1px solid ${C.border}`, background: "#fff", padding: "16px 20px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
            {t.nav.map((n, i) => (
              <button key={n} onClick={() => {
                const target = NAV_TARGETS[i];
                if (target.tab !== null) setTab(target.tab);
                scrollToId(target.id);
                setMobileMenuOpen(false);
              }} style={{
                border: "none", background: "none", padding: 0, fontSize: 15, color: C.ink, fontWeight: 600, cursor: "pointer", textAlign: "left",
              }}>{n}</button>
            ))}
            <div style={{ height: 1, background: C.border, margin: "4px 0" }} />
            <div style={{ display: "flex", background: C.bg, borderRadius: 999, padding: 3, border: `1px solid ${C.border}`, alignSelf: "flex-start" }}>
              {["tr", "ru", "en"].map((l) => (
                <button key={l} onClick={() => setLang(l)} style={{
                  border: "none", cursor: "pointer", padding: "6px 13px", borderRadius: 999, fontSize: 12.5, fontWeight: 700,
                  background: lang === l ? C.red : "transparent", color: lang === l ? "#fff" : "#6B7280",
                }}>{T[l].langName}</button>
              ))}
            </div>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ ...linkRowStyle, padding: "10px 4px" }}><MessageCircle size={17} color={C.green} /> WhatsApp</a>
            <a href={TG_LINK} target="_blank" rel="noopener noreferrer" style={{ ...linkRowStyle, padding: "10px 4px" }}><Send size={17} color={C.blue} /> Telegram</a>
          </div>
        )}
      </div>

      {/* ---------- HERO ---------- */}
      <div style={{ background: C.navy, padding: "72px 28px 76px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 480, height: 480, borderRadius: "50%", background: `radial-gradient(circle, ${C.heroGlow}, transparent 70%)`, top: -180, left: "50%", transform: "translateX(-50%)" }} />
        <div style={{ position: "relative", maxWidth: 780, margin: "0 auto" }}>
          <div style={{ marginBottom: 22 }}><Badge tone="dark"><Sparkles size={13} /> {t.hero.badge}</Badge></div>
          <div className="hero-h1" style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 48, lineHeight: 1.18, color: "#fff" }}>
            {t.hero.h1a}<br /><span style={{ color: C.red }}>{t.hero.h1b}</span>
          </div>
          <div style={{ fontSize: 16.5, color: "#AEB3C2", marginTop: 22, lineHeight: 1.6, maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>
            {t.hero.desc}
          </div>
          <div className="hero-ctas" style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 32 }}>
            <button onClick={() => scrollToId("section-problem")} style={{ border: "none", cursor: "pointer", background: C.red, color: "#fff", padding: "14px 26px", borderRadius: 999, fontWeight: 700, fontSize: 14.5, display: "flex", alignItems: "center", gap: 8 }}>
              {t.hero.cta1} <ArrowRight size={16} />
            </button>
            <button onClick={() => { setTab(1); scrollToId("section-product"); }} style={{ border: `1px solid ${C.navyBorder}`, cursor: "pointer", background: C.navyCard, color: "#fff", padding: "14px 26px", borderRadius: 999, fontWeight: 700, fontSize: 14.5, display: "flex", alignItems: "center", gap: 8 }}>
              <Bot size={16} /> {t.hero.cta2}
            </button>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 22, color: "#8B92A5", fontSize: 12.5 }}>
            <Smartphone size={14} /> App Store · Google Play
          </div>
        </div>
      </div>

      {/* ---------- PROBLEM ---------- */}
      <div id="section-problem" className="section-pad" style={{ maxWidth: 1100, margin: "0 auto", padding: "88px 28px 20px" }}>
        <Reveal>
          <SectionTitle badge={t.problem.badge} title={t.problem.title} accent={t.problem.accent} desc={t.problem.desc} badgeTone="pink" />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mv-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {t.problem.points.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 20, padding: 26 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 13, background: C.redPale, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                    <Icon size={20} color={C.red} />
                  </div>
                  <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 15.5, marginBottom: 8 }}>{p.title}</div>
                  <div style={{ fontSize: 13, color: C.gray, lineHeight: 1.6 }}>{p.desc}</div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* ---------- CONCEPT / LEVELS ---------- */}
      <div id="section-concept" className="section-pad" style={{ maxWidth: 1180, margin: "0 auto", padding: "88px 28px 40px" }}>
        <Reveal>
          <SectionTitle badge={t.concept.badge} title={t.concept.title} accent={t.concept.accent} desc={t.concept.desc} badgeTone="pink" />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mv-grid-2col" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
            {t.levels.map((lvl, i) => {
              const Icon = lvl.icon;
              return (
                <div key={i} style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 20, padding: "26px 16px", textAlign: "center" }}>
                  <div style={{
                    width: 54, height: 54, borderRadius: 16, margin: "0 auto 14px", display: "flex", alignItems: "center", justifyContent: "center",
                    background: i === 0 ? C.red : i === 4 ? C.navy : "#EEF0F4",
                  }}>
                    <Icon size={22} color={i === 0 || i === 4 ? "#fff" : C.gray} />
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: C.red, letterSpacing: 0.5 }}>{lvl.code}</div>
                  <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 16, margin: "4px 0" }}>{lvl.city}</div>
                  <div style={{ fontSize: 11.5, color: C.gray, textTransform: "uppercase", letterSpacing: 0.4 }}>{lvl.desc}</div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* ---------- USP FORMULA ---------- */}
      <div style={{ maxWidth: 900, margin: "48px auto 0", padding: "0 28px" }}>
        <Reveal>
          <div style={{ background: C.navy, borderRadius: 24, padding: "32px 28px", textAlign: "center" }}>
            <div style={{ color: "#fff", fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 16, lineHeight: 1.5, marginBottom: 22 }}>
              «{t.usp.tagline}»
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 10 }}>
              {t.usp.formula.map((item, i) => (
                <React.Fragment key={i}>
                  <span style={{
                    background: C.navyCard, color: "#D5D9E2", fontSize: 12.5, fontWeight: 600,
                    padding: "9px 16px", borderRadius: 999, border: `1px solid ${C.navyBorder}`,
                  }}>{item}</span>
                  {i < t.usp.formula.length - 1 && <Plus size={14} color="#5B6172" />}
                </React.Fragment>
              ))}
              <span style={{ color: "#5B6172", fontSize: 18, fontWeight: 700, margin: "0 2px" }}>=</span>
              <span style={{ background: C.red, color: "#fff", fontSize: 13, fontWeight: 800, padding: "9px 18px", borderRadius: 999 }}>
                {t.usp.result}
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ---------- PRODUCT TABS ---------- */}
      <div id="section-product" style={{ maxWidth: 1180, margin: "0 auto", padding: "40px 28px 20px" }}>
        <Reveal>
          <div className="tab-row" style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 30, flexWrap: "wrap" }}>
            {t.tabs.labels.map((l, i) => (
              <button key={i} className="tab-btn" onClick={() => setTab(i)} style={{
                cursor: "pointer", padding: "11px 22px", borderRadius: 999, fontWeight: 700, fontSize: 13.5,
                background: tab === i ? C.navy : "#fff", color: tab === i ? "#fff" : C.gray, border: `1px solid ${tab === i ? C.navy : C.border}`,
              }}>{l}</button>
            ))}
          </div>
        </Reveal>

        {tab === 0 && (
          <Reveal>
            <div className="passport-card" style={{ background: "#fff", borderRadius: 24, border: `1px solid ${C.border}`, padding: 32, maxWidth: 760, margin: "0 auto" }}>
              <div className="passport-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: C.redPale, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Globe size={22} color={C.red} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 17 }}>{t.tabs.passport.title}</div>
                    <div style={{ fontSize: 12.5, color: C.gray }}>{t.tabs.passport.sub}</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 24, color: C.red }}>3/5</div>
                  <div style={{ fontSize: 11.5, color: C.gray }}>{t.tabs.passport.cities}</div>
                </div>
              </div>

              <div style={{ position: "relative", width: "100%", maxWidth: 420, margin: "0 auto 22px" }}>
                <svg viewBox="0 0 600 300" style={{ width: "100%", height: "auto", display: "block" }}>
                  <polygon points={TURKEY_OUTLINE} fill={C.bluePale} stroke={C.border} strokeWidth="2" />
                  <path
                    d={`M ${TURKEY_CITY_COORDS.map((p) => `${p.x} ${p.y}`).join(" L ")}`}
                    fill="none" stroke={C.red} strokeWidth="3" strokeDasharray="9 9" opacity="0.45"
                  />
                  {TURKEY_CITY_COORDS.map((p, i) => {
                    const status = i < 3 ? "done" : i === 3 ? "current" : "locked";
                    const color = status === "done" ? "#16C784" : status === "current" ? C.red : C.grayLight;
                    return (
                      <g key={i}>
                        {status === "current" && (
                          <circle cx={p.x} cy={p.y} r="26" fill="none" stroke={C.red} strokeWidth="3" opacity="0.5">
                            <animate attributeName="r" values="20;32;20" dur="1.8s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values="0.6;0.05;0.6" dur="1.8s" repeatCount="indefinite" />
                          </circle>
                        )}
                        <circle cx={p.x} cy={p.y} r="17" fill={color} stroke="#fff" strokeWidth="3" opacity={status === "locked" ? 0.6 : 1} />
                        {status === "done" && (
                          <text x={p.x} y={p.y + 6.5} textAnchor="middle" fontSize="17" fontWeight="800" fill="#fff">&#10003;</text>
                        )}
                        <text x={p.x} y={p.y - 28} textAnchor="middle" fontSize="21" fontWeight="800" fill={C.ink} fontFamily="Manrope, sans-serif">{t.levels[i].code}</text>
                        <text x={p.x} y={p.y + 39} textAnchor="middle" fontSize="18" fontWeight="600" fill={C.gray}>{t.levels[i].city}</text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div style={{ fontSize: 12, fontWeight: 700, color: C.gray, marginBottom: 6, display: "flex", justifyContent: "space-between" }}>
                <span>{t.tabs.passport.progressLabel}</span><span style={{ color: C.ink }}>60%</span>
              </div>
              <div style={{ height: 9, borderRadius: 999, background: "#EEF0F4", overflow: "hidden", marginBottom: 26 }}>
                <div style={{ width: "60%", height: "100%", borderRadius: 999, background: `linear-gradient(90deg, #16C784, ${C.red})` }} />
              </div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: C.grayLight, letterSpacing: 0.5, marginBottom: 10 }}>{t.tabs.passport.badgesLabel}</div>
              <div className="mv-grid-2col" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                {t.tabs.passport.badges.map((b, i) => {
                  const Icon = b.icon;
                  return (
                    <div key={i} style={{
                      border: `1px solid ${b.locked ? C.border : C.badgeEarnedBorder}`, borderRadius: 16, padding: "16px 12px", textAlign: "center",
                      background: b.locked ? "#FAFAFA" : C.badgeEarnedBg, opacity: b.locked ? 0.55 : 1,
                    }}>
                      <Icon size={20} color={b.locked ? C.grayLight : C.red} style={{ marginBottom: 8 }} />
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{b.name}</div>
                      <div style={{ fontSize: 10.5, color: C.gray, marginTop: 2 }}>{b.desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        )}

        {tab === 1 && (
          <Reveal>
            <AiAssistant
              lang={lang}
              title={t.tabs.ai.title}
              desc={t.tabs.ai.desc}
              roles={t.tabs.ai.roles}
              labels={{
                inputPlaceholder: t.tabs.ai.inputPlaceholder,
                send: t.tabs.ai.send,
                correctionLabel: t.tabs.ai.correctionLabel,
                thinking: t.tabs.ai.thinking,
                sendError: t.tabs.ai.sendError,
                aiLangName: t.tabs.ai.langNameForAI,
              }}
            />
          </Reveal>
        )}

        {tab === 2 && (
          <Reveal>
            <CommunityTab community={t.tabs.community} />
          </Reveal>
        )}

        {tab === 3 && (
          <Reveal>
            <CultureBlogTab blog={t.tabs.blog} />
          </Reveal>
        )}
      </div>

      {/* ---------- CURRENT STATUS ---------- */}
      <div id="section-status" className="section-pad" style={{ maxWidth: 1100, margin: "0 auto", padding: "90px 28px 20px" }}>
        <Reveal><SectionTitle badge={t.status.badge} title={t.status.title} desc={t.status.desc} badgeTone="pink" /></Reveal>
        <Reveal delay={0.1}>
          <div className="mv-grid-2col" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {t.status.items.map((it, i) => {
              const Icon = it.icon;
              return (
                <div key={i} style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 18, padding: 22, display: "flex", gap: 14, alignItems: "center" }}>
                  <div style={{ width: 38, height: 38, borderRadius: 11, background: C.redPale, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={17} color={C.red} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 13.5, marginBottom: 3 }}>{it.title}</div>
                    <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.5 }}>{it.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* ---------- MARKET VALIDATION ---------- */}
      <div className="section-pad" style={{ maxWidth: 900, margin: "0 auto", padding: "90px 28px 0" }}>
        <Reveal>
          <div style={{ background: "linear-gradient(120deg, #F0F5FF, #E7EEFF)", borderRadius: 24, padding: "32px 34px", display: "flex", alignItems: "center", gap: 28, flexWrap: "wrap" }}>
            <div style={{
              width: 116, height: 116, borderRadius: "50%", background: "#fff", flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 26, color: C.red,
              boxShadow: "0 10px 30px rgba(47,107,255,0.18)",
            }}>{t.validation.value}</div>
            <div style={{ flex: 1, minWidth: 260 }}>
              <div style={{ marginBottom: 10 }}><Badge tone="pink">{t.validation.badge}</Badge></div>
              <div style={{ fontSize: 15, color: "#374151", lineHeight: 1.6 }}>
                {t.validation.prefix} <span style={{ color: C.red, fontWeight: 800 }}>{t.validation.value}</span> {t.validation.text}
              </div>
              <div style={{ fontSize: 12, color: C.grayLight, marginTop: 10, fontStyle: "italic" }}>{t.validation.methodology}</div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ---------- MOAT ---------- */}
      <div id="section-moat" className="section-pad" style={{ maxWidth: 1000, margin: "0 auto", padding: "90px 28px 20px" }}>
        <Reveal><SectionTitle badge={t.moat.badge} title={t.moat.title} desc={t.moat.desc} badgeTone="pink" /></Reveal>
        <Reveal delay={0.1}>
          <div className="mv-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, marginBottom: 16 }}>
            {t.moat.points.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} style={{ background: C.navy, borderRadius: 18, padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 11, background: C.navyCard, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={18} color={C.red} />
                  </div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 14.5, lineHeight: 1.4 }}>{p.title}</div>
                  <div style={{ color: "#9AA1B2", fontSize: 12.5, lineHeight: 1.55 }}>{p.desc}</div>
                </div>
              );
            })}
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div style={{ background: C.navy, borderRadius: 20, padding: 26 }}>
            <div style={{ background: C.navyCard, borderRadius: 14, padding: "16px 18px", display: "flex", gap: 12, alignItems: "flex-start" }}>
              <Check size={16} color="#16C784" style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ color: "#D5D9E2", fontSize: 13, lineHeight: 1.6 }}>{t.moat.positioning.conclusion}</div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ---------- TEAM ---------- */}
      <div id="section-team" className="section-pad" style={{ maxWidth: 1040, margin: "0 auto", padding: "90px 28px 20px" }}>
        <Reveal><SectionTitle badge={t.team.badge} title={t.team.title} desc={t.team.desc} badgeTone="pink" /></Reveal>
        <Reveal delay={0.1}>
          <div className="mv-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20, alignItems: "stretch" }}>
            {t.team.members.map((m, i) => {
              const Icon = m.icon;
              const HIcon = m.highlightIcon;
              return (
                <div key={i} style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 22, padding: 28, display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#EEF0F4", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon size={24} color={C.gray} />
                    </div>
                    <div>
                      <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 16.5 }}>{m.name}</div>
                      <div style={{ color: C.red, fontWeight: 700, fontSize: 12.5 }}>{m.role}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 12.5, color: C.gray, lineHeight: 1.5 }}>{m.education}</div>

                  <div style={{ background: C.redPale, borderRadius: 14, padding: 16, display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <div style={{ width: 30, height: 30, borderRadius: 9, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <HIcon size={15} color={C.red} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 13, color: C.ink, marginBottom: 3 }}>{m.highlightTitle}</div>
                      <div style={{ fontSize: 12.5, color: "#4B5563", lineHeight: 1.55 }}>{m.highlightDesc}</div>
                    </div>
                  </div>

                  {m.languages.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {m.languages.map((l) => (
                        <span key={l.name} style={{
                          fontSize: 11, fontWeight: 600, color: C.blue, background: C.bluePale,
                          padding: "5px 10px", borderRadius: 999,
                        }}>{l.name} · {l.level}</span>
                      ))}
                    </div>
                  )}

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto" }}>
                    {m.skills.map((s) => (
                      <span key={s} style={{
                        fontSize: 11, fontWeight: 600, color: C.gray, background: C.bg, border: `1px solid ${C.border}`,
                        padding: "5px 10px", borderRadius: 999,
                      }}>{s}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* ---------- CTA / CONTACT ---------- */}
      <div id="section-contact" style={{ background: `linear-gradient(135deg, ${C.red}, ${C.redDark})`, marginTop: 90, padding: "80px 28px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 500, height: 500, border: "40px solid rgba(255,255,255,0.06)", borderRadius: "50%", top: -120, right: -160 }} />
        <div style={{ position: "relative", maxWidth: 640, margin: "0 auto" }}>
          <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 30, color: "#fff", lineHeight: 1.3 }}>{t.cta.title}</div>
          <div style={{ fontSize: 15, color: "rgba(255,255,255,0.85)", marginTop: 14, lineHeight: 1.6 }}>{t.cta.desc}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
            <a href={TG_LINK} target="_blank" rel="noopener noreferrer" style={{ ...ctaBtnStyle, background: "#fff", color: C.red }}>
              <Send size={16} /> {t.cta.telegram}
            </a>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ ...ctaBtnStyle, background: C.green, color: "#fff" }}>
              <MessageCircle size={16} /> {t.cta.whatsapp}
            </a>
          </div>
        </div>
      </div>

      {/* ---------- FOOTER ---------- */}
      <div style={{ background: C.ink, padding: "22px 28px", textAlign: "center" }}>
        <div style={{ color: "#fff", fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 14, marginBottom: 4 }}>ALTERNA</div>
        <div style={{ color: "#6B7280", fontSize: 12 }}>{t.footer}</div>
        <a href={MAIL_LINK} style={{ color: "#8B92A5", fontSize: 12, marginTop: 6, display: "inline-block", textDecoration: "none" }}>
          tima.axmetov2004@gmail.com
        </a>
      </div>
    </div>
  );
}

const linkRowStyle = {
  display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10,
  fontSize: 13, fontWeight: 600, color: C.ink, textDecoration: "none",
};

const ctaBtnStyle = {
  border: "none", cursor: "pointer", padding: "13px 22px", borderRadius: 999, fontWeight: 700, fontSize: 13.5,
  display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none",
};
