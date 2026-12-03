/*
 * ВСЁ СОДЕРЖИМОЕ САЙТА — В ЭТОМ ФАЙЛЕ.
 * Чтобы что-то поменять, правьте только здесь: index.html и cv.html собираются из этих данных.
 *
 * Текст на трёх языках записывается так: { en: "...", ru: "...", kk: "..." }.
 * Если перевода нет, показывается английский вариант. Обычная строка "..." — одинакова на всех языках.
 * В полях bio, news и summary можно использовать простые HTML-теги: <a>, <b>, <i>.
 */
window.SITE = {
  updated: "2026-12-03",
  url: "https://n-y-t.github.io/",

  name: { en: "Nursultan Yessenbek", ru: "Нурсултан Есенбек", kk: "Нұрсұлтан Есенбек" },
  initials: "NY",
  // Положите фото в assets/img/photo.jpg и раскомментируйте строку ниже (лучше квадрат 600×600 или 600×700).
  photo: "",
  // photo: "assets/img/photo.jpg",

  headline: {
    en: "MSc student in AI · Kazakh NLP · LLM security · Data analytics",
    ru: "Магистрант по ИИ · NLP для казахского · безопасность LLM · аналитика данных",
    kk: "ЖИ магистранты · қазақ тіліне NLP · LLM қауіпсіздігі · деректер аналитикасы"
  },

  github: "N-Y-T",

  contacts: [
    {
      tag: { en: "Academic", ru: "Учёба", kk: "Оқу" },
      email: "nursultan.yessenbek@qairu.edu.kz",
      place: { en: "🏫 QAIRU, Astana, Kazakhstan", ru: "🏫 QAIRU, Астана, Казахстан", kk: "🏫 QAIRU, Астана, Қазақстан" }
    }
  ],

  links: [
    { id: "github", label: "GitHub", url: "https://github.com/N-Y-T" },
    { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/nyn01" },
    { id: "cv", label: { en: "CV", ru: "Резюме", kk: "Түйіндеме" }, url: "cv.html" }
    // Добавьте Google Scholar / ORCID, когда появятся:
    // { id: "scholar", label: "Scholar", url: "https://scholar.google.com/citations?user=..." },
    // { id: "orcid", label: "ORCID", url: "https://orcid.org/..." },
  ],

  bio: [
    {
      en: "Сәлем, I'm Nursultan 👋. I'm an <b>MSc student in Artificial Intelligence</b> at <b>Qazaq AI Research University (QAIRU)</b> in Astana and a <b>Lead Specialist</b> at KMG Engineering, part of the KazMunayGas group. I study how language models cope with <b>Kazakh as people actually write it</b> — typed on a Russian keyboard and mixed with Russian — and how to keep <b>LLM agents within their permissions</b> under prompt injection.",
      ru: "Сәлем, я Нурсултан 👋. Я <b>магистрант по искусственному интеллекту</b> в <b>Qazaq AI Research University (QAIRU)</b> в Астане и <b>ведущий специалист</b> в КМГ Инжиниринг (группа КазМунайГаз). Изучаю, как языковые модели справляются с <b>казахским языком в том виде, в каком на нём реально пишут</b>, — на русской раскладке и вперемешку с русским, — и как удерживать <b>LLM-агентов в рамках их прав доступа</b> при промпт-инъекциях.",
      kk: "Сәлем, мен Нұрсұлтанмын 👋. Астанадағы <b>Qazaq AI Research University (QAIRU)</b> университетінің <b>жасанды интеллект магистрантымын</b> және ҚазМұнайГаз тобына кіретін «ҚМГ Инжиниринг» компаниясының <b>жетекші маманымын</b>. Тілдік модельдердің <b>қазақ тілін адамдар шын мәнінде қалай жазса, солай</b> — орыс пернетақтасында терілген және орыс тілімен араласқан күйде — қалай түсінетінін, сондай-ақ промпт-инъекция кезінде <b>LLM агенттерін рұқсат шегінде</b> қалай ұстауға болатынын зерттеймін."
    },
    {
      en: "Before research, I spent four years turning enterprise data into decisions — BI, ERP and HR analytics in construction and oil &amp; gas, including an AI assistant on n8n that gives managers 24/7 access to current data. My pilot study <a href=\"https://github.com/N-Y-T/kazfin-surface\">KazFin-Surface</a> shows that typing Kazakh on a Russian keyboard costs open Kazakh LLMs <b>6–7 accuracy points</b> on KazMMLU.",
      ru: "До исследований четыре года превращал корпоративные данные в решения — BI-, ERP- и HR-аналитика в строительстве и нефтегазе, включая ИИ-ассистента на n8n, который даёт руководителям доступ к актуальным данным 24/7. Мой пилот <a href=\"https://github.com/N-Y-T/kazfin-surface\">KazFin-Surface</a> показывает: казахский текст, набранный на русской раскладке, снижает точность открытых казахских LLM на KazMMLU на <b>6–7 процентных пунктов</b>.",
      kk: "Зерттеуге дейін төрт жыл бойы корпоративтік деректерді шешімге айналдырдым: құрылыс пен мұнай-газ саласындағы BI, ERP және HR-аналитика, соның ішінде басшыларға өзекті деректерді тәулік бойы беретін n8n негізіндегі AI-көмекші. <a href=\"https://github.com/N-Y-T/kazfin-surface\">KazFin-Surface</a> пилоттық зерттеуім көрсеткендей, қазақ мәтінін орыс пернетақтасында теру ашық қазақ LLM-дерінің KazMMLU дәлдігін <b>6–7 пайыздық тармаққа</b> төмендетеді."
    }
  ],

  interests: [
    { en: "Low-resource & code-switched NLP", ru: "NLP для малоресурсных языков и смешанной речи", kk: "Ресурсы аз тілдерге және аралас мәтінге NLP" },
    { en: "LLM evaluation & robustness", ru: "Оценка и устойчивость LLM", kk: "LLM бағалау және тұрақтылығы" },
    { en: "Prompt injection & access control", ru: "Промпт-инъекции и контроль доступа", kk: "Промпт-инъекция және қолжетімділікті басқару" },
    { en: "Financial reasoning", ru: "Финансовые рассуждения", kk: "Қаржылық пайымдау" },
    { en: "Forecasting & simulation", ru: "Прогнозирование и симуляции", kk: "Болжау және модельдеу" }
  ],

  open: {
    title: { en: "Open to", ru: "Открыт к", kk: "Ашықпын" },
    rows: [
      {
        k: { en: "Research", ru: "Исследованиям", kk: "Зерттеуге" },
        v: { en: "Collaborations on Kazakh and code-switched NLP, LLM evaluation, AI security", ru: "Совместные работы по NLP для казахского и смешанных текстов, оценке LLM, безопасности ИИ", kk: "Қазақ және аралас мәтінге арналған NLP, LLM бағалау, ЖИ қауіпсіздігі бойынша бірлескен жұмыс" }
      },
      {
        k: { en: "RA roles", ru: "Позициям RA", kk: "RA қызметіне" },
        v: { en: "Research assistant positions in NLP and trustworthy AI", ru: "Позиции научного ассистента в NLP и доверенном ИИ", kk: "NLP және сенімді ЖИ саласындағы ғылыми ассистент қызметі" }
      },
      {
        k: { en: "Workshops", ru: "Воркшопам", kk: "Семинарларға" },
        v: { en: "Excel, BI and AI for analysts — in Kazakh, Russian or English", ru: "Excel, BI и ИИ для аналитиков — на казахском, русском или английском", kk: "Аналитиктерге Excel, BI және ЖИ — қазақ, орыс немесе ағылшын тілінде" }
      }
    ]
  },

  // Ключевые цифры. href ведёт к работе на карте исследований (#w-<id>).
  stats: [
    { value: { en: "−7.2 pp", ru: "−7,2 п.п.", kk: "−7,2 т." }, href: "#w-kazmmlu", label: { en: "Sherkala-8B on KazMMLU when Kazakh is typed on a Russian keyboard", ru: "Sherkala-8B на KazMMLU, если казахский набран на русской раскладке", kk: "Қазақ мәтіні орыс пернетақтасында терілгенде Sherkala-8B нәтижесі (KazMMLU)" } },
    { value: { en: "1,440", ru: "1 440", kk: "1 440" }, href: "#w-kazfin", label: { en: "finance tasks in six registers, same numbers and answers", ru: "финансовых задач в шести регистрах с одинаковыми числами и ответами", kk: "алты регистрдегі қаржылық есеп, сандары мен жауаптары бірдей" } },
    { value: "288", href: "#w-acl-lab", label: { en: "measured LLM calls in the access-control experiment", ru: "измеренных вызовов LLM в эксперименте по контролю доступа", kk: "қолжетімділікті басқару экспериментіндегі LLM шақырулары" } },
    { value: "−40%", href: "#w-cashflow", label: { en: "project payment delays after real-time cash-flow monitoring", ru: "задержек платежей по проектам после мониторинга денежных потоков", kk: "ақша ағынын нақты уақытта бақылаудан кейінгі төлем кідірістері" } },
    { value: { en: "15 s → 1.8 s", ru: "15 с → 1,8 с", kk: "15 с → 1,8 с" }, href: "#w-bi-auto", label: { en: "dashboard refresh time after rewriting DAX", ru: "время обновления дашборда после переписывания DAX", kk: "DAX қайта жазылғаннан кейінгі дашборд жаңару уақыты" } },
    { value: "−25%", href: "#w-chatbot", label: { en: "manual effort in subsidiaries' monthly and quarterly reports", ru: "ручного труда в ежемесячной и квартальной отчётности ДЗО", kk: "еншілес ұйымдардың айлық және тоқсандық есебіндегі қол еңбегі" } }
  ],

  // Новости: date — "ГГГГ-ММ". Новые добавляйте сверху.
  news: [
    { date: "2026-11", icon: "🔬", text: {
      en: "Released <a href=\"https://github.com/N-Y-T/kazfin-surface\">KazFin-Surface</a>: Kazakh typed on a Russian keyboard lowers accuracy of Sherkala-8B, KazLLM-8B and Qwen2.5-7B on finance tasks and on KazMMLU.",
      ru: "Опубликовал <a href=\"https://github.com/N-Y-T/kazfin-surface\">KazFin-Surface</a>: казахский текст на русской раскладке снижает точность Sherkala-8B, KazLLM-8B и Qwen2.5-7B на финансовых задачах и на KazMMLU.",
      kk: "<a href=\"https://github.com/N-Y-T/kazfin-surface\">KazFin-Surface</a> жарияладым: орыс пернетақтасында терілген қазақ мәтіні Sherkala-8B, KazLLM-8B және Qwen2.5-7B модельдерінің қаржылық есептер мен KazMMLU бойынша дәлдігін төмендетеді." } },
    { date: "2026-10", icon: "🛡️", text: {
      en: "Ran a 288-call experiment on LLM access control under prompt injection and extended it to RAG attacks. A paper with T. Zhukabayeva is in preparation.",
      ru: "Провёл эксперимент из 288 вызовов по контролю доступа LLM при промпт-инъекциях и расширил его на атаки через RAG. Готовим статью с Т. Жукабаевой.",
      kk: "Промпт-инъекция кезіндегі LLM қолжетімділігін басқару бойынша 288 шақырудан тұратын эксперимент жүргіздім және оны RAG шабуылдарына кеңейттім. Т. Жукабаевамен бірге мақала дайындап жатырмыз." } },
    { date: "2026-10", icon: "🏆", text: {
      en: "HackAlem AI, where I took part, set the <b>Guinness World Records</b> title for the most participants in an agentic AI hackathon.",
      ru: "Хакатон HackAlem AI, в котором я участвовал, установил <b>рекорд Гиннесса</b> по числу участников хакатона по агентному ИИ.",
      kk: "Мен қатысқан HackAlem AI хакатоны агенттік ЖИ хакатонына қатысушылар саны бойынша <b>Гиннесс рекордын</b> орнатты." } },
    { date: "2026-09", icon: "🤖", text: {
      en: "HackAlem AI, Kazakhtelecom track: built an agent that compares org structures before and after a reorganisation and flags lost or duplicated functions.",
      ru: "HackAlem AI, трек Казахтелекома: сделали агента, который сравнивает оргструктуры до и после реорганизации и находит потерянные и дублирующиеся функции.",
      kk: "HackAlem AI, Қазақтелеком трегі: қайта ұйымдастыруға дейінгі және кейінгі ұйымдық құрылымды салыстырып, жоғалған не қайталанған функцияларды табатын агент жасадық." } },
    { date: "2026-09", icon: "🎓", text: {
      en: "Started the MSc in Artificial Intelligence at Qazaq AI Research University.",
      ru: "Начал магистратуру по искусственному интеллекту в Qazaq AI Research University.",
      kk: "Qazaq AI Research University-де жасанды интеллект магистратурасын бастадым." } },
    { date: "2025-07", icon: "💼", text: {
      en: "Joined KMG Engineering as Lead Specialist.",
      ru: "Перешёл в КМГ Инжиниринг на должность ведущего специалиста.",
      kk: "«ҚМГ Инжиниринг» компаниясына жетекші маман болып ауыстым." } }
  ],

  // Колонки карты исследований
  themes: [
    { id: "kz", name: { en: "Kazakh language AI", ru: "ИИ для казахского", kk: "Қазақ тіліне ЖИ" },
      desc: { en: "How models handle Kazakh as it is really typed.", ru: "Как модели понимают казахский в реальном виде.", kk: "Модельдер нақты жазылған қазақ мәтінін қалай түсінеді." } },
    { id: "sec", name: { en: "LLM security", ru: "Безопасность LLM", kk: "LLM қауіпсіздігі" },
      desc: { en: "Access control, prompt injection and RAG attacks.", ru: "Контроль доступа, промпт-инъекции, атаки через RAG.", kk: "Қолжетімділікті басқару, промпт-инъекция, RAG шабуылдары." } },
    { id: "agents", name: { en: "Agents & automation", ru: "Агенты и автоматизация", kk: "Агенттер мен автоматтандыру" },
      desc: { en: "AI assistants that replace manual reporting.", ru: "ИИ-ассистенты вместо ручной отчётности.", kk: "Қолмен есеп жасауды алмастыратын AI-көмекшілер." } },
    { id: "plan", name: { en: "Planning & digital twins", ru: "Планирование и цифровые двойники", kk: "Жоспарлау және цифрлық егіздер" },
      desc: { en: "Forecasts and simulations for people, money and cities.", ru: "Прогнозы и симуляции для персонала, финансов и городов.", kk: "Персонал, қаржы және қала үшін болжау мен модельдеу." } }
  ],

  /*
   * Работы на карте. type: "paper" | "project" | "work" (работа в индустрии).
   * line — работы с одинаковым line соединяются линией. highlight: true — награда, рекорд или ключевой результат.
   * featured: true — показать карточкой в разделе «Проекты».
   */
  works: [
    { id: "kazfin", title: "KazFin-Surface", theme: "kz", year: 2026, type: "paper", line: "kzfin", highlight: true, featured: true,
      sub: { en: "keyboard & code-switching", ru: "раскладка и смешение языков", kk: "пернетақта және тіл араластыру" },
      summary: {
        en: "1,440 finance tasks in six registers with identical numbers and answers. Typing Kazakh on a Russian keyboard lowers pooled accuracy of three open models from 22.1% to 17.2% (McNemar p = 0.002); code-switching splits the models.",
        ru: "1 440 финансовых задач в шести регистрах с одинаковыми числами и ответами. Русская раскладка снижает общую точность трёх открытых моделей с 22,1% до 17,2% (McNemar p = 0,002); смешение языков разводит модели в разные стороны.",
        kk: "Сандары мен жауаптары бірдей алты регистрдегі 1 440 қаржылық есеп. Орыс пернетақтасы үш ашық модельдің жалпы дәлдігін 22,1%-дан 17,2%-ға түсіреді (McNemar p = 0,002); тіл араластыру модельдерге әртүрлі әсер етеді." },
      tags: ["Python", "Transformers", "Kaggle", "Sherkala", "KazLLM", "Qwen2.5"],
      links: [ { label: "code", url: "https://github.com/N-Y-T/kazfin-surface" }, { label: "results", url: "https://github.com/N-Y-T/kazfin-surface/tree/main/runs/2026-11-20/analysis" } ] },

    { id: "kazmmlu", title: "KazMMLU, RU keyboard", theme: "kz", year: 2026, type: "paper", line: "kzfin",
      sub: { en: "robustness test", ru: "тест устойчивости", kk: "тұрақтылық тесті" },
      summary: {
        en: "1,107 Kazakh KazMMLU questions as published vs. typed on a Russian keyboard: −7.2, −6.4 and −6.4 points for Sherkala-8B, KazLLM-8B and Qwen2.5-7B (all p < 10⁻⁵).",
        ru: "1 107 казахских вопросов KazMMLU в исходном виде и на русской раскладке: −7,2, −6,4 и −6,4 п.п. для Sherkala-8B, KazLLM-8B и Qwen2.5-7B (везде p < 10⁻⁵).",
        kk: "KazMMLU-дің 1 107 қазақша сұрағы бастапқы күйде және орыс пернетақтасында: Sherkala-8B, KazLLM-8B және Qwen2.5-7B үшін −7,2, −6,4 және −6,4 тармақ (барлығында p < 10⁻⁵)." },
      links: [ { label: "code", url: "https://github.com/N-Y-T/kazfin-surface" } ] },

    { id: "acl-lab", title: "Prompt-injection lab", theme: "sec", year: 2026, type: "project", line: "acl", featured: true,
      sub: { en: "access control & RAG", ru: "контроль доступа и RAG", kk: "қолжетімділік және RAG" },
      summary: {
        en: "Interactive lab that tests whether an LLM keeps role-based permissions under prompt injection: 288 measured calls, a RAG extension with context-injection cases and in-browser Qwen2.5-0.5B inference. Raw requests, responses and checksums are published.",
        ru: "Интерактивная лаборатория: удерживает ли LLM ролевые права доступа при промпт-инъекциях. 288 измеренных вызовов, расширение на RAG с инъекциями в контекст и инференс Qwen2.5-0.5B прямо в браузере. Сырые запросы, ответы и контрольные суммы опубликованы.",
        kk: "LLM промпт-инъекция кезінде рөлдік рұқсаттарды сақтай ма — соны тексеретін интерактивті зертхана: 288 өлшенген шақыру, контекстке инъекциясы бар RAG кеңейтімі және браузердегі Qwen2.5-0.5B инференсі. Шикі сұраулар, жауаптар мен бақылау сомалары жарияланған." },
      tags: ["TypeScript", "React", "Cloudflare Workers", "Qwen2.5", "RAG"],
      links: [ { label: "code", url: "https://github.com/N-Y-T/qairu-ai-safety" }, { label: "report", url: "https://github.com/N-Y-T/qairu-ai-safety/blob/main/docs/Midterm_Report_EN.pdf" }, { label: "dashboard", url: "https://n-y-t.github.io/qairu-ai-safety/" } ] },

    { id: "acl-paper", title: { en: "LLM access control", ru: "Контроль доступа LLM", kk: "LLM қолжетімділігі" }, theme: "sec", year: 2027, type: "paper", line: "acl",
      sub: { en: "in preparation", ru: "в подготовке", kk: "дайындалуда" },
      summary: {
        en: "Paper on LLM access control under prompt injection, with T. Zhukabayeva (QAIRU). In preparation.",
        ru: "Статья о контроле доступа LLM при промпт-инъекциях, совместно с Т. Жукабаевой (QAIRU). В подготовке.",
        kk: "Промпт-инъекция кезіндегі LLM қолжетімділігін басқару туралы мақала, Т. Жукабаевамен (QAIRU) бірге. Дайындалуда." } },

    { id: "bi-auto", title: { en: "Budget automation", ru: "Автоматизация бюджета", kk: "Бюджетті автоматтандыру" }, theme: "agents", year: 2022, type: "work", line: "auto",
      sub: { en: "Power Query M, macros", ru: "Power Query M, макросы", kk: "Power Query M, макростар" },
      summary: {
        en: "At Geometry: annual and quarterly budget planning automated with macros and Power Query M, saving 20 hours a month; dashboard refresh cut from 15 s to 1.79 s by simplifying DAX.",
        ru: "В Geometry: автоматизировал годовое и квартальное бюджетирование макросами и Power Query M (минус 20 часов в месяц); время обновления дашбордов сократил с 15 до 1,79 с, упростив DAX.",
        kk: "Geometry-де: жылдық және тоқсандық бюджетті макростар мен Power Query M арқылы автоматтандырдым (айына 20 сағат үнем); DAX-ты жеңілдетіп, дашбордтың жаңаруын 15 с-тан 1,79 с-қа дейін қысқарттым." } },

    { id: "chatbot", title: { en: "AI data assistant", ru: "ИИ-ассистент по данным", kk: "Деректер бойынша AI-көмекші" }, theme: "agents", year: 2024, type: "work", line: "auto",
      sub: { en: "n8n · KazMunayGas", ru: "n8n · КазМунайГаз", kk: "n8n · ҚазМұнайГаз" },
      summary: {
        en: "At KazMunayGas (2023–25): internal AI chatbot on n8n with 24/7 access to current data; automated data collection from SAP BPC and 1C; reworked subsidiaries' report forms, cutting manual effort by 25%.",
        ru: "В КазМунайГазе (2023–25): внутренний ИИ-чат-бот на n8n с доступом к актуальным данным 24/7; автоматический сбор данных из SAP BPC и 1С; переработанные формы отчётов ДЗО — на 25% меньше ручного труда.",
        kk: "ҚазМұнайГазда (2023–25): өзекті деректерге тәулік бойы қол жеткізетін n8n негізіндегі ішкі AI-чатбот; SAP BPC мен 1С-тен деректерді автоматты жинау; еншілес ұйымдардың есеп нысандарын қайта жасап, қол еңбегін 25%-ға азайттым." } },

    { id: "hackalem", title: { en: "Org-structure agent", ru: "Агент по оргструктуре", kk: "Ұйымдық құрылым агенті" }, theme: "agents", year: 2026, type: "project", line: "auto", highlight: true, featured: true,
      sub: { en: "HackAlem AI", ru: "HackAlem AI", kk: "HackAlem AI" },
      summary: {
        en: "Kazakhtelecom track at HackAlem AI: an agent that compares regulations and org structures before and after a reorganisation, flags lost or duplicated functions and drafts a conclusion citing clauses. The hackathon set a Guinness World Records title.",
        ru: "Трек Казахтелекома на HackAlem AI: агент сравнивает положения и оргструктуры до и после реорганизации, находит потерянные и дублирующиеся функции и готовит заключение со ссылками на пункты. Хакатон установил рекорд Гиннесса.",
        kk: "HackAlem AI-дағы Қазақтелеком трегі: агент қайта ұйымдастыруға дейінгі және кейінгі ережелер мен құрылымдарды салыстырып, жоғалған не қайталанған функцияларды тауып, тармақтарға сілтеме жасай отырып қорытынды жазады. Хакатон Гиннесс рекордын орнатты." },
      tags: ["LLM agents", "RAG", "Python"] },

    { id: "cashflow", title: { en: "Cash-flow monitor", ru: "Мониторинг ДДС", kk: "Ақша ағынын бақылау" }, theme: "plan", year: 2023, type: "work", line: "plan", highlight: true,
      sub: { en: "Power BI + 1C", ru: "Power BI + 1С", kk: "Power BI + 1С" },
      summary: {
        en: "At Integra Construction KZ: auto-updating real-time cash-flow monitoring (Power BI + 1C) cut project payment delays by 40%; financial dashboards made reporting 30% faster; estimate deviations fell from 15% to 5%.",
        ru: "В Integra Construction KZ: автообновляемый мониторинг денежных потоков в реальном времени (Power BI + 1С) снизил задержки платежей по проектам на 40%; финансовые дашборды ускорили отчётность на 30%; отклонения от смет сократились с 15% до 5%.",
        kk: "Integra Construction KZ-да: нақты уақыттағы ақша ағынын автоматты бақылау (Power BI + 1С) жоба төлемдерінің кідірісін 40%-ға азайтты; қаржылық дашбордтар есепті 30%-ға жеделдетті; сметадан ауытқу 15%-дан 5%-ға төмендеді." } },

    { id: "swp", title: { en: "Workforce planner", ru: "Планировщик персонала", kk: "Персоналды жоспарлау" }, theme: "plan", year: 2026, type: "project", line: "plan", featured: true,
      sub: { en: "Monte Carlo · 7 languages", ru: "Монте-Карло · 7 языков", kk: "Монте-Карло · 7 тіл" },
      summary: {
        en: "Single-file app for strategic workforce planning over an industrial project's life cycle: Monte Carlo forecasts (P10/P50/P90), attrition and hiring models, automation risk, reskilling cost-benefit and an AI assistant that edits the scenario itself.",
        ru: "Приложение в одном файле для стратегического планирования персонала на жизненном цикле промышленного объекта: прогноз Монте-Карло (P10/P50/P90), модели текучести и найма, риск автоматизации, анализ затрат на переобучение и ИИ-ассистент, который сам меняет сценарий.",
        kk: "Өнеркәсіптік нысанның өмірлік циклі бойынша персоналды стратегиялық жоспарлауға арналған бір файлдық қосымша: Монте-Карло болжамы (P10/P50/P90), кету және жалдау модельдері, автоматтандыру тәуекелі, қайта оқыту шығынын талдау және сценарийді өзі өзгертетін AI-көмекші." },
      tags: ["JavaScript", "SVG", "Monte Carlo", "Gemini API"],
      links: [ { label: "code", url: "https://github.com/N-Y-T/WLP" } ] },

    { id: "qala", title: "Qala Twin", theme: "plan", year: 2026, type: "project", line: "twin", featured: true,
      sub: { en: "digital twin of Astana", ru: "цифровой двойник Астаны", kk: "Астананың цифрлық егізі" },
      summary: {
        en: "A digital twin of Astana's urban infrastructure. A cloud demo stand is being set up with automatic deployment from GitHub Actions.",
        ru: "Цифровой двойник городской инфраструктуры Астаны. Готовится демо-стенд в облаке с автоматическим развёртыванием через GitHub Actions.",
        kk: "Астана қалалық инфрақұрылымының цифрлық егізі. GitHub Actions арқылы автоматты түрде орналастырылатын бұлттық демо-стенд дайындалуда." },
      tags: ["Digital twin", "GitHub Actions", "Cloud"],
      private: true }
  ],

  publications: [
    {
      authors: "N. Yessenbek",
      title: "KazFin-Surface: do language models reason worse about finance when Kazakh is written the way people actually type?",
      venue: { en: "Pilot study · open code and data", ru: "Пилотное исследование · открытый код и данные", kk: "Пилоттық зерттеу · ашық код пен деректер" },
      year: 2026, work: "kazfin",
      links: [ { label: "code", url: "https://github.com/N-Y-T/kazfin-surface" }, { label: "results", url: "https://github.com/N-Y-T/kazfin-surface/tree/main/runs/2026-11-20/analysis" } ],
      bibtex: "@misc{yessenbek2026kazfin,\n  title  = {KazFin-Surface: Do Language Models Reason Worse About Finance When Kazakh Is Written the Way People Actually Type?},\n  author = {Yessenbek, Nursultan},\n  year   = {2026},\n  howpublished = {\\url{https://github.com/N-Y-T/kazfin-surface}}\n}"
    },
    {
      authors: "N. Yessenbek, T. Zhukabayeva",
      title: { en: "LLM access control under prompt injection (working title)", ru: "Контроль доступа LLM при промпт-инъекциях (рабочее название)", kk: "Промпт-инъекция кезіндегі LLM қолжетімділігін басқару (жұмыс атауы)" },
      venue: { en: "In preparation", ru: "В подготовке", kk: "Дайындалуда" },
      year: 2026, work: "acl-paper",
      links: [ { label: "code", url: "https://github.com/N-Y-T/qairu-ai-safety" }, { label: "report", url: "https://github.com/N-Y-T/qairu-ai-safety/blob/main/docs/Midterm_Report_EN.pdf" } ]
    }
  ],

  career: [
    { from: "2025-07", to: null,
      role: { en: "Lead Specialist", ru: "Ведущий специалист", kk: "Жетекші маман" },
      org: { en: "KMG Engineering", ru: "КМГ Инжиниринг", kk: "ҚМГ Инжиниринг" },
      place: { en: "Astana", ru: "Астана", kk: "Астана" },
      bullets: [
        { en: "Company strategy, people processes and organisational growth through data-driven solutions.", ru: "Стратегия компании, HR-процессы и организационное развитие на основе данных.", kk: "Деректерге негізделген шешімдер арқылы компания стратегиясы, HR-процестер және ұйымдық даму." }
      ] },
    { from: "2023-08", to: "2025-07",
      role: { en: "Senior HR Analyst", ru: "Старший HR-аналитик", kk: "Аға HR-талдаушы" },
      org: { en: "KazMunayGas", ru: "КазМунайГаз", kk: "ҚазМұнайГаз" },
      place: { en: "Astana", ru: "Астана", kk: "Астана" },
      bullets: [
        { en: "Automated data collection and processing in SAP BPC and 1C, shortening request processing time.", ru: "Автоматизировал сбор и обработку данных в SAP BPC и 1С, сократив время обработки запросов.", kk: "SAP BPC және 1С жүйелерінде деректерді жинау мен өңдеуді автоматтандырып, сұрауларды өңдеу уақытын қысқарттым." },
        { en: "Reworked subsidiaries' monthly and quarterly report forms: 25% less manual effort and human error.", ru: "Переработал формы ежемесячной и квартальной отчётности ДЗО: на 25% меньше ручного труда и ошибок.", kk: "Еншілес ұйымдардың айлық және тоқсандық есеп нысандарын қайта жасадым: қол еңбегі мен қате 25%-ға азайды." },
        { en: "Built an internal AI chatbot on n8n giving departments 24/7 access to current data.", ru: "Создал внутренний ИИ-чат-бот на n8n с доступом к актуальным данным 24/7.", kk: "Бөлімдерге өзекті деректерді тәулік бойы беретін n8n негізіндегі ішкі AI-чатбот жасадым." }
      ] },
    { from: "2023-02", to: "2023-08",
      role: { en: "ERP Analyst", ru: "ERP-аналитик", kk: "ERP талдаушы" },
      org: "Integra Construction KZ",
      place: { en: "Astana", ru: "Астана", kk: "Астана" },
      bullets: [
        { en: "Power BI financial dashboards: reports prepared 30% faster.", ru: "Финансовые дашборды в Power BI: отчёты готовятся на 30% быстрее.", kk: "Power BI қаржылық дашбордтары: есептер 30%-ға жылдам дайындалады." },
        { en: "Real-time cash-flow monitoring (Power BI + 1C): 40% fewer project payment delays.", ru: "Мониторинг денежных потоков в реальном времени (Power BI + 1С): на 40% меньше задержек платежей.", kk: "Нақты уақыттағы ақша ағынын бақылау (Power BI + 1С): төлем кідірістері 40%-ға азайды." },
        { en: "Monthly 1C analysis cut estimate deviations from 15% to 5%.", ru: "Ежемесячный анализ в 1С снизил отклонения от смет с 15% до 5%.", kk: "1С-тегі ай сайынғы талдау сметадан ауытқуды 15%-дан 5%-ға төмендетті." }
      ] },
    { from: "2022-08", to: "2023-02",
      role: { en: "BI Analyst", ru: "BI-аналитик", kk: "BI талдаушы" },
      org: "Geometry",
      place: { en: "Astana", ru: "Астана", kk: "Астана" },
      bullets: [
        { en: "Dashboard refresh time cut from 15 s to 1.79 s by simplifying DAX.", ru: "Время обновления дашбордов сокращено с 15 до 1,79 с за счёт упрощения DAX.", kk: "DAX-ты жеңілдету арқылы дашборд жаңаруы 15 с-тан 1,79 с-қа қысқарды." },
        { en: "Automated annual and quarterly budgeting with macros and Power Query M: 20 hours a month saved.", ru: "Автоматизировал годовое и квартальное бюджетирование макросами и Power Query M: минус 20 часов в месяц.", kk: "Жылдық және тоқсандық бюджетті макростар мен Power Query M арқылы автоматтандырдым: айына 20 сағат үнем." }
      ] }
  ],

  education: [
    { from: "2026-09", to: "2027-07",
      degree: { en: "MSc, Artificial Intelligence", ru: "Магистратура, искусственный интеллект", kk: "Магистратура, жасанды интеллект" },
      org: "Qazaq AI Research University (QAIRU)",
      place: { en: "Astana", ru: "Астана", kk: "Астана" } },
    { from: "2019-09", to: "2022-07",
      degree: { en: "BBA, IT Management", ru: "Бакалавр, управление ИТ (BBA)", kk: "Бакалавр, АТ менеджменті (BBA)" },
      org: "Astana IT University",
      place: { en: "Astana", ru: "Астана", kk: "Астана" } }
  ],

  certs: [
    { year: 2026, name: { en: "HackAlem AI — Guinness World Records participant (most participants in an agentic AI hackathon)", ru: "HackAlem AI — участник рекорда Гиннесса (больше всего участников хакатона по агентному ИИ)", kk: "HackAlem AI — Гиннесс рекордына қатысушы (агенттік ЖИ хакатонына ең көп қатысушы)" } },
    { year: 2021, name: { en: "Google Project Management Professional Certificate", ru: "Google Project Management Professional Certificate", kk: "Google Project Management Professional Certificate" }, url: "https://coursera.org/verify/56X8UFL53GVA" },
    { year: null, name: "Google — System Administration and IT Infrastructure Services" }
  ],

  skills: [
    { group: { en: "ML & NLP", ru: "ML и NLP", kk: "ML және NLP" }, items: ["Python", "PyTorch", "Hugging Face Transformers", "LLM evaluation", "RAG", "Kaggle GPU"] },
    { group: { en: "Analytics", ru: "Аналитика", kk: "Аналитика" }, items: ["SQL", "Power BI / DAX", "Power Query M", "Excel / VBA", "1C", "SAP BPC"] },
    { group: { en: "Engineering", ru: "Разработка", kk: "Әзірлеу" }, items: ["JavaScript / TypeScript", "React", "n8n", "GitHub Actions", "Cloudflare Workers"] },
    { group: { en: "Languages", ru: "Языки", kk: "Тілдер" }, items: [ { en: "Kazakh", ru: "Казахский", kk: "Қазақ" }, { en: "Russian", ru: "Русский", kk: "Орыс" }, { en: "English", ru: "Английский", kk: "Ағылшын" } ] }
  ],

  // Подписи интерфейса
  ui: {
    en: {
      about: "About", research: "Research", projects: "Projects", pubs: "Publications", experience: "Experience", cv: "CV",
      contact: "Contact", career: "Career", education: "Education", interests: "Research interests",
      news: "Latest news", showAll: "show all", showLess: "show less",
      stats: "Selected results",
      mapTitle: "Research map", mapSub: "{n} works in {t} themes, {y0} to {y1}",
      legendOne: "One work, in its theme and year", legendLine: "Works in one line of work", legendHl: "Record or key result", legendHint: "Point at a work to see details",
      fAll: "All", fPaper: "Papers", fProject: "Projects", fWork: "Industry",
      selProjects: "Selected projects", privateCode: "code private",
      pubsTitle: "Publications & reports", bibtex: "BibTeX", copied: "Copied",
      expTitle: "Experience", present: "present",
      repos: "Live from GitHub", reposSub: "Most recently updated public repositories", reposErr: "GitHub is not responding right now — open the profile:", updatedAgo: "updated",
      certs: "Certificates", skills: "Skills",
      copyEmail: "Copy email", emailMe: "Email me", search: "Search", searchPh: "Search sections, projects, links…", noResults: "Nothing found",
      themeToggle: "Switch theme", lastUpdated: "Last updated", print: "Print / save as PDF", back: "Homepage",
      gSections: "Sections", gWorks: "Works", gLinks: "Links", gActions: "Actions",
      aTheme: "Toggle dark mode", aLang: "Language", aCopy: "Copy email address", aCV: "Open printable CV",
      types: { paper: "paper", project: "project", work: "industry" },
      linkLabels: { code: "code", results: "results", report: "report", dashboard: "dashboard" },
      notFound: "This page does not exist.", skip: "Skip to content"
    },
    ru: {
      about: "Обо мне", research: "Исследования", projects: "Проекты", pubs: "Публикации", experience: "Опыт", cv: "Резюме",
      contact: "Контакты", career: "Карьера", education: "Образование", interests: "Научные интересы",
      news: "Новости", showAll: "показать все", showLess: "свернуть",
      stats: "Ключевые результаты",
      mapTitle: "Карта исследований", mapSub: "{n} работ в {t} направлениях, {y0}–{y1}",
      legendOne: "Работа — в своём направлении и году", legendLine: "Работы одной линии", legendHl: "Рекорд или ключевой результат", legendHint: "Наведите на работу, чтобы увидеть детали",
      fAll: "Все", fPaper: "Статьи", fProject: "Проекты", fWork: "Индустрия",
      selProjects: "Избранные проекты", privateCode: "код закрыт",
      pubsTitle: "Публикации и отчёты", bibtex: "BibTeX", copied: "Скопировано",
      expTitle: "Опыт работы", present: "н.в.",
      repos: "Живая лента GitHub", reposSub: "Недавно обновлённые публичные репозитории", reposErr: "GitHub сейчас не отвечает — откройте профиль:", updatedAgo: "обновлён",
      certs: "Сертификаты", skills: "Навыки",
      copyEmail: "Скопировать почту", emailMe: "Написать", search: "Поиск", searchPh: "Разделы, проекты, ссылки…", noResults: "Ничего не найдено",
      themeToggle: "Сменить тему", lastUpdated: "Обновлено", print: "Печать / сохранить в PDF", back: "На главную",
      gSections: "Разделы", gWorks: "Работы", gLinks: "Ссылки", gActions: "Действия",
      aTheme: "Тёмная / светлая тема", aLang: "Язык", aCopy: "Скопировать адрес почты", aCV: "Открыть резюме для печати",
      types: { paper: "статья", project: "проект", work: "индустрия" },
      linkLabels: { code: "код", results: "результаты", report: "отчёт", dashboard: "дашборд" },
      notFound: "Такой страницы нет.", skip: "К содержанию"
    },
    kk: {
      about: "Туралы", research: "Зерттеу", projects: "Жобалар", pubs: "Жарияланымдар", experience: "Тәжірибе", cv: "Түйіндеме",
      contact: "Байланыс", career: "Мансап", education: "Білім", interests: "Ғылыми қызығушылық",
      news: "Жаңалықтар", showAll: "барлығы", showLess: "жасыру",
      stats: "Негізгі нәтижелер",
      mapTitle: "Зерттеу картасы", mapSub: "{t} бағытта {n} жұмыс, {y0}–{y1}",
      legendOne: "Жұмыс — өз бағыты мен жылында", legendLine: "Бір желідегі жұмыстар", legendHl: "Рекорд немесе негізгі нәтиже", legendHint: "Толығырақ көру үшін жұмысқа меңзерді апарыңыз",
      fAll: "Барлығы", fPaper: "Мақалалар", fProject: "Жобалар", fWork: "Өндіріс",
      selProjects: "Таңдаулы жобалар", privateCode: "код жабық",
      pubsTitle: "Жарияланымдар мен есептер", bibtex: "BibTeX", copied: "Көшірілді",
      expTitle: "Жұмыс тәжірибесі", present: "қазір",
      repos: "GitHub жаңалықтары", reposSub: "Жақында жаңартылған ашық репозиторийлер", reposErr: "GitHub қазір жауап бермей тұр — профильді ашыңыз:", updatedAgo: "жаңартылды",
      certs: "Сертификаттар", skills: "Дағдылар",
      copyEmail: "Поштаны көшіру", emailMe: "Хат жазу", search: "Іздеу", searchPh: "Бөлімдер, жобалар, сілтемелер…", noResults: "Ештеңе табылмады",
      themeToggle: "Тақырыпты ауыстыру", lastUpdated: "Жаңартылды", print: "Басып шығару / PDF сақтау", back: "Басты бет",
      gSections: "Бөлімдер", gWorks: "Жұмыстар", gLinks: "Сілтемелер", gActions: "Әрекеттер",
      aTheme: "Қараңғы / жарық тақырып", aLang: "Тіл", aCopy: "Пошта мекенжайын көшіру", aCV: "Басып шығаруға арналған түйіндеме",
      types: { paper: "мақала", project: "жоба", work: "өндіріс" },
      linkLabels: { code: "код", results: "нәтижелер", report: "есеп", dashboard: "дашборд" },
      notFound: "Мұндай бет жоқ.", skip: "Мазмұнға өту"
    }
  },

  months: {
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    ru: ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
    kk: ["қаң", "ақп", "нау", "сәу", "мам", "мау", "шіл", "там", "қыр", "қаз", "қар", "жел"]
  }
};
