const $ = (s) => document.querySelector(s),
  root = $("#root"),
  modal = $("#modal"),
  outputPrefix = "#download/";
let S,
  U,
  R,
  A,
  lang = sessionStorage.exportDemoLang || "ru",
  page = "home",
  arg = "",
  busy = false,
  timer,
  market = [];
const P = ["Возмещение затрат", "Экспортная акселерация", "Торговая миссия"],
  T = [
    "Черновик",
    "Подана",
    "На рассмотрении",
    "На доработке",
    "На комиссии",
    "Одобрена",
    "Подписана заявителем",
    "Мониторинг",
    "Завершена",
    "Отклонена",
    "Отозвана",
    "Срок истёк",
    "Взыскание",
  ];
const nav = {
  home: ["layout-dashboard", "Обзор"],
  apps: ["files", "Заявки"],
  support: ["layers", "Меры поддержки"],
  monitor: ["shield-check", "Обязательства"],
  events: ["calendar-days", "Мероприятия"],
  markets: ["chart-no-axes-combined", "Аналитика рынков"],
  deals: ["truck", "Сделки и логистика"],
  companies: ["building-2", "Компании"],
  library: ["book-open", "База знаний"],
  reports: ["chart-pie", "Отчётность"],
  crm: ["contact", "CRM"],
  admin: ["settings", "Управление"],
  profile: ["user", "Мой профиль"],
  help: ["circle-help", "Помощь"],
  notice: ["bell", "Уведомления"],
  detail: ["files", "Карточка заявки"],
};
const translations = {
  Обзор: ["Шолу", "Overview"],
  Заявки: ["Өтінімдер", "Applications"],
  "Меры поддержки": ["Қолдау шаралары", "Support"],
  Обязательства: ["Міндеттемелер", "Obligations"],
  Мероприятия: ["Іс-шаралар", "Events"],
  "Аналитика рынков": ["Нарықты талдау", "Market insights"],
  "Сделки и логистика": ["Мәмілелер және логистика", "Deals and logistics"],
  Компании: ["Компаниялар", "Companies"],
  "База знаний": ["Білім базасы", "Knowledge base"],
  Отчётность: ["Есептілік", "Reports"],
  Управление: ["Басқару", "Administration"],
  "Мой профиль": ["Менің профилім", "My profile"],
  Помощь: ["Көмек", "Help"],
  Уведомления: ["Хабарламалар", "Notifications"],
  "Карточка заявки": ["Өтінім картасы", "Application details"],
  "Кабинет экспортёра": [
    "Экспорттаушы кабинеті",
    "Exporter workspace",
  ],
  "Рабочее пространство": ["Жұмыс кеңістігі", "Workspace"],
  Сервисы: ["Қызметтер", "Services"],
  "Подать заявку": ["Өтінім беру", "Apply"],
  "Новая заявка": ["Жаңа өтінім", "New application"],
  "Все заявки": ["Барлық өтінімдер", "All applications"],
  "Последние заявки": ["Соңғы өтінімдер", "Recent applications"],
  "Ближайшие события": ["Алдағы іс-шаралар", "Upcoming events"],
  Все: ["Барлығы", "All"],
  Услуга: ["Қызмет", "Service"],
  Статус: ["Мәртебе", "Status"],
  Дата: ["Күні", "Date"],
  Номер: ["Нөмір", "Number"],
  "Всего заявок": ["Өтінімдер саны", "Total applications"],
  "К доработке": ["Түзету қажет", "Needs revision"],
  "К возмещению": ["Өтемақы", "Reimbursement"],
  Выйти: ["Шығу", "Sign out"],
  Сохранить: ["Сақтау", "Save"],
  "Для слабовидящих": ["Нашар көретіндерге", "High contrast"],
  "Учебный режим": ["Оқу режимі", "Training mode"],
  "Сменить роль": ["Рөлді өзгерту", "Switch role"],
  "Профиль компании": ["Компания профилі", "Company profile"],
  Товар: ["Тауар", "Product"],
  Страна: ["Ел", "Country"],
  Регион: ["Өңір", "Region"],
  Документы: ["Құжаттар", "Documents"],
  История: ["Тарих", "History"],
  Поиск: ["Іздеу", "Search"],
  Скачать: ["Жүктеп алу", "Download"],
  Загрузить: ["Жүктеу", "Upload"],
  Назад: ["Артқа", "Back"],
  Отправить: ["Жіберу", "Submit"],
  "Нет записей": ["Жазбалар жоқ", "No records"],
  Создать: ["Жасау", "Create"],
  Программа: ["Бағдарлама", "Program"],
  Сумма: ["Сома", "Amount"],
  Анкета: ["Сауалнама", "Questionnaire"],
  Войти: ["Кіру", "Sign in"],
  Регистрация: ["Тіркелу", "Register"],

  Контакты: ["Байланыстар", "Contacts"],
  "Цель участия": ["Қатысу мақсаты", "Objective"],
  Наименование: ["Атауы", "Name"],
  "Дата акта": ["Акт күні", "Act date"],
  Период: ["Кезең", "Period"],
  "Вид затрат": ["Шығын түрі", "Cost type"],
  "Статус экспортёра": ["Экспорттаушы мәртебесі", "Exporter status"],
  Срок: ["Мерзім", "Deadline"],
  Исполнитель: ["Орындаушы", "Assignee"],
  "Затраты, ₸": ["Шығындар, ₸", "Costs, ₸"],
  "Все статусы": ["Барлық мәртебелер", "All statuses"],
  "Все услуги": ["Барлық қызметтер", "All services"],
};
[...P, ...T].forEach(
  (k, i) =>
    (translations[k] = [
      [
        "Шығындарды өтеу",
        "Экспорттық акселерация",
        "Сауда миссиясы",
        "Жоба",
        "Берілді",
        "Қаралуда",
        "Түзетуде",
        "Комиссияда",
        "Мақұлданды",
        "Өтінім беруші қол қойды",
        "Мониторинг",
        "Аяқталды",
        "Қабылданбады",
        "Қайтарылды",
        "Мерзімі өтті",
        "Өндіріп алу",
      ][i],
      [
        "Reimbursement",
        "Export acceleration",
        "Trade mission",
        "Draft",
        "Submitted",
        "Under review",
        "Needs revision",
        "Committee",
        "Approved",
        "Signed by applicant",
        "Monitoring",
        "Completed",
        "Rejected",
        "Withdrawn",
        "Expired",
        "Collection",
      ][i],
    ]),
);
Object.assign(translations, window.moreLanguages);
const tr = (s) => Object.hasOwn(translations,s) && Array.isArray(translations[s]) ? (translations[s][{ kk: 0, en: 1 }[lang]] || s) : s;
function translate(el = root) {
  let w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    let n = w.currentNode,
      v = n.nodeValue.trim();
    if (v && tr(v) != v) n.nodeValue = n.nodeValue.replace(v, tr(v));
  }
  lucide.createIcons({ attrs: { "aria-hidden": "true" } });
}
const h = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const icon = (k) => (k ? '<i data-lucide="' + k + '"></i>' : ""),
  btn = (label, go, ic = "", cl = "outline") =>
    '<button type="button" ' +
    (!label
      ? 'aria-label="' +
        h(
          tr(
            {
              menu: "Навигация",
              help: "Помощь",
              big: "Для слабовидящих",
              close: "Закрыть",
            }[go] || go,
          ),
        ) +
        '" title="' +
        h(
          tr(
            {
              menu: "Навигация",
              help: "Помощь",
              big: "Для слабовидящих",
              close: "Закрыть",
            }[go] || go,
          ),
        ) +
        '" '
      : "") +
    'class="' +
    cl +
    '" data-go="' +
    h(go) +
    '">' +
    icon(ic) +
    h(label) +
    "</button>",
  link = (label, path) =>
    '<a class="btn outline" href="' +
    outputPrefix +
    h(path) +
    '">' +
    h(label) +
    "</a>",
  money = (n) => Number(n || 0).toLocaleString(lang) + " ₸",
  dt = (d, time = false) =>
    d
      ? new Date(d).toLocaleDateString(lang, {
          day: "2-digit",
          month: "short",
          year: "numeric",
          ...(time ? { hour: "2-digit", minute: "2-digit" } : {}),
        })
      : "—",
  by = (rows, id) => rows.find((v) => v.id == id),
  manager = (a) => by(S.users, a.manager)?.name || "—",
  badge = (a) =>
    '<span class="badge s' + a.status + '">' + tr(T[a.status]) + "</span>",
  empty = '<p class="muted item">Нет записей</p>',
  values = (s) =>
    s
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);
function options(arr, value) {
  return arr
    .map((v) => {
      let [k, t] = Array.isArray(v) ? v : [v, v];
      return (
        '<option value="' +
        h(k) +
        '" ' +
        (String(value) == String(k) ? "selected" : "") +
        ">" +
        h(tr(t)) +
        "</option>"
      );
    })
    .join("");
}
function fields(spec, d = {}) {
  return Object.entries(spec)
    .map(([k, v]) => {
      let [name, type = "text", required = false] =
        typeof v == "string" ? [v] : v;
      return (
        '<label class="' +
        (type == "textarea" ? "wide" : "") +
        '">' +
        h(tr(name)) +
        (required ? " *" : "") +
        "<" +
        (Array.isArray(type)
          ? "select"
          : type == "textarea"
            ? "textarea"
            : "input") +
        ' name="' +
        h(k) +
        '" ' +
        (required ? "required " : "") +
        'autocomplete="' +
        "off" +
        '" ' +
        (["hs"].includes(k) ? ' inputmode="numeric" ' : "") +
        (Array.isArray(type)
          ? ">" + options(type, d[k]) + "</select>"
          : type == "textarea"
            ? ">" + h(d[k]) + "</textarea>"
            : ' type="' +
              type +
              '" ' +
              (type == "number" ? 'min="0" step="any" ' : "") +
              'value="' +
              h(d[k]) +
              '">') +
        "</label>"
      );
    })
    .join("");
}
const form = (id, body, label = "Сохранить", extra = "") =>
    '<form class="stack" data-form="' +
    id +
    '" autocomplete="off"><div class="grid">' +
    body +
    '</div><div class="actions"><button class="primary">' +
    tr(label) +
    "</button>" +
    extra +
    "</div></form>",
  card = (title, body, action = "") =>
    '<section class="card"><div class="between"><h2>' +
    h(title) +
    "</h2>" +
    action +
    "</div>" +
    body +
    "</section>",
  kv = (d, labels = {}) =>
    Object.entries(d)
      .filter(([k, v]) => v !== "" && v != null)
      .map(
        ([k, v]) =>
          '<div class="kv"><span>' +
          h(tr([labels[k]].flat()[0] || k)) +
          "</span><b>" +
          h(v) +
          "</b></div>",
      )
      .join(""),
  item = (s) => '<div class="item">' + s + "</div>",
  info = (s, w = false) =>
    '<div class="info ' + (w ? "warn" : "") + '">' + s + "</div>";
function toast(t) {
  clearTimeout(timer);
  $("#toast").textContent = t;
  timer = setTimeout(() => ($("#toast").textContent = ""), 4000);
}
function popup(title, body) {
  modal.innerHTML =
    '<div class="between"><h2>' +
    h(title) +
    "</h2>" +
    btn("", "close", "x", "") +
    '</div><div id="err" role="alert"></div>' +
    body;
  modal.setAttribute("aria-labelledby", "dialogTitle");
  modal.querySelector("h2").id = "dialogTitle";
  modal.showModal();
  translate(modal);
}
const request=Demo.request;
async function load() {
  S = await request();
  U = S.me;
  R = S.roles?.indexOf(U?.role);
  A = S.apps?.slice().reverse();
}
async function change(x, file, dest) {
  let r = await request(
    {
      ...(page == "detail" ? { id: +arg, version: by(A, arg)?.version } : {}),
      ...x,
    },
    file,
  );
  await load();
  modal.close();
  if (dest) go(dest == "created" ? "detail:" + r.id : dest);
  else render();
  toast("Сохранено");
  return r;
}
function go(s) {
  if (location.hash == "#" + s) render();
  else location.hash = s;
}
const logo =
  '<a href="#home" data-go="home" class="logo" translate="no"><svg aria-hidden="true" width="36" height="36" viewBox="0 0 36 36"><path fill="#163d68" d="M16.5 1 31 9.3 24.2 13.2 16.5 8.8 8.6 13.3 8.6 22.5 16.5 27 24.4 22.5 24.4 18.1 31 14.3 31 26.4 16.5 34.8 2 26.4 2 9.4Z"/><path fill="#bc8e3e" d="m15.6 18.4 18.6-10.7v7.5L15.6 25.9Z"/></svg>Экспорт</a>';
function sections() {
  return [
    "home",
    ...(R <= 4 ? ["apps", ...(!R ? ["support"] : []), "monitor"] : []),
    "events",
    "markets",
    ...(R <= 4 ? ["deals"] : []),
    "companies",
    "library",
    ...(R >= 1 && R <= 4 ? ["reports", "crm"] : []),
    ...(R === 4 ? ["admin"] : []),
  ];
}
function navigation(keys = sections()) {
  return keys
    .map(
      (k) =>
        '<a href="#' +
        k +
        '" data-go="' +
        k +
        '" ' +
        (page === k || (page === "detail" && k === "apps")
          ? 'aria-current="page"'
          : "") +
        ">" +
        tr(nav[k][1]) +
        "</a>",
    )
    .join("");
}
function masthead() {
  const identity =
    '<button class="user" data-go="account"><span class="avatar">' +
    h(
      U.name
        .split(" ")
        .map((v) => v[0])
        .join("")
        .slice(0, 2),
    ) +
    "</span><span>" +
    h(U.name) +
    "<small>" +
    tr(U.role) +
    "</small></span>" +
    icon("chevron-down") +
    "</button>";
  return (
    '<button class="skip" data-go="skip">К содержанию</button><header><div class="wrap between"><div class="row brand">' +
    btn("", "menu", "menu", "mobile") +
    logo +
    '<span class="system-title">' +
    tr("Кабинет экспортёра") +
    '</span></div><div class="row tools">' +
    (S.demo ? btn("Сменить роль", "roles", "repeat-2", "demo-switch") : "") +
    '<div class="row locale">' +
    icon("globe") +
    '<select id="lang" aria-label="Язык">' +
    options(
      [
        ["ru", "RU"],
        ["kk", "ҚАЗ"],
        ["en", "EN"],
      ],
      lang,
    ) +
    "</select></div>" +
    btn("", "big", "eye", "vision") +
    btn("", "help", "circle-help", "help") +
    '<button aria-label="' +
    tr("Уведомления") +
    '" class="bell" data-go="notice">' +
    icon("bell") +
    (S.notices.some((n) => n.time > S.seen)
      ? '<span class="dot"></span>'
      : "") +
    "</button>" +
    identity +
    "</div></div></header>" +
    '<nav aria-label="Навигация"><div class="wrap">' +
    navigation() +
    "</div></nav>"
  );
}
function auth(){
  root.innerHTML='<div class="auth stack">'+logo+card('Выбор учебной роли',info('Используйте только вымышленные данные. Изменения видны в этой вкладке.')+'<div class="grid">'+["Экспортёр","Оператор","Комиссия","Представитель","Администратор","Редактор","Модератор"].map((name,i)=>btn(name,'demo:'+(i+1),'user')).join('')+'</div>')+btn("Сбросить демо","resetDemo")+'</div>';translate()
}
function render() {
  modal.close();
  document.body.classList.toggle("big", sessionStorage.exportDemoBig == "1");
  document.documentElement.lang = lang;
  [page, arg] = location.hash.slice(1).split(":");
  if (!page || !Object.hasOwn(nav, page)) page = "home";
  if (!U) return auth();
  if(R>4&&["apps","monitor","deals","detail"].includes(page))page="home";
  if (
    (page == "admin" && R != 4) ||
    (["reports", "crm"].includes(page) && !(R >= 1 && R <= 4)) ||
    (page == "support" && R != 0)
  )
    page = "home";
  document.title = tr(nav[page][1]) + " · Экспорт";
  root.innerHTML =
    masthead() +
    '<main id="view" class="wrap content stack" tabindex="-1" data-page="' +
    page +
    '"></main><footer class="wrap between"><div>Экспорт &nbsp; / &nbsp; ' +
    tr("Учебный режим") +
    " · " +
    tr("Вымышленные данные") + " · " + tr("Без юридической силы") +
    "</div>" +
    btn("Для слабовидящих", "big", "eye", "link") +
    "</footer>";
  let views = {
    home,
    apps: registry,
    support,
    events,
    detail,
    profile,
    monitor: registry,
    reports: registry,
    markets,
    companies,
    crm: companies,
    admin,
    library,
    deals,
    help,
    notice,
  };
  $("#view").innerHTML =
    (page == "home" || page == "detail"
      ? ""
      : '<div class="between"><h1>' +
        nav[page][1] +
        "</h1>" +
        (page == "apps" && !R
          ? btn("Новая заявка", "support", "plus", "primary")
          : "") +
        "</div>") + views[page]();
  if (["apps", "monitor", "reports"].includes(page)) {
    const saved = history.state?.registry;
    if (saved && saved.key === location.hash) {
      for (const [id, val] of Object.entries(saved.fields))
        $("#" + id).value = val;
    }
    refresh();
  }
  if (page == "markets") calculate();
  translate();
}
const compactDate = (d) =>
  d
    ? new Date(d).toLocaleDateString(lang, {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : "—";
const recordRef = (a) => a.reg || tr("Черновик") + " " + a.id;
function dueDate(a) {
  const overdue = a.due && Date.parse(a.due) < Date.now();
  return (
    '<time class="' +
    (overdue ? "overdue" : "") +
    '" title="' +
    h(dt(a.due, true)) +
    '">' +
    (overdue ? tr("Просрочено") + " · " : "") +
    compactDate(a.due) +
    "</time>"
  );
}
function table(rows, mini = false) {
  if (!rows.length)
    return '<div class="empty">' + icon("files") + tr("Нет записей") + "</div>";
  let cols = [
    "Номер",
    "Услуга",
    ...(!mini || R ? ["Компания"] : []),
    "Дата подачи",
    ...(!mini ? ["Исполнитель"] : []),
    "Статус",
    "Срок",
    "Сумма",
  ];
  return (
    '<div class="scroll"><table class="ledger"><thead><tr>' +
    cols.map((c) => '<th scope="col">' + tr(c) + "</th>").join("") +
    '<th aria-label="Открыть"></th></tr></thead><tbody>' +
    rows
      .map((a) => {
        const cells = [
          '<a class="ref" href="#detail:' +
            a.id +
            '" data-go="detail:' +
            a.id +
            '">' +
            h(recordRef(a)) +
            "</a>",
          "<b>" + tr(P[a.kind]) + "</b>",
          ...(!mini || R ? [h(a.profile.name || "—")] : []),
          compactDate(a.submitted),
          ...(!mini ? [h(manager(a))] : []),
          badge(a),
          dueDate(a),
          a.kind || !a.amount ? "—" : money(a.amount),
        ];
        return (
          '<tr data-entry="' +
          a.id +
          '">' +
          cells
            .map(
              (v, i) =>
                '<td data-caption="' + h(tr(cols[i])) + '">' + v + "</td>",
            )
            .join("") +
          "<td>" +
          icon("chevron-right") +
          "</td></tr>"
        );
      })
      .join("") +
    "</tbody></table></div>"
  );
}
function figures(rows) {
  return [
    ["Всего заявок", rows.length, "apps"],
    [
      "На рассмотрении",
      rows.filter((a) => [1, 2, 4].includes(a.status)).length,
      "apps:active",
    ],
    ["На доработке", rows.filter((a) => a.status === 3).length, "apps:3"],
  ];
}
function funds(rows) {
  return money(
    rows
      .filter((a) => [5, 6, 7, 8, 12].includes(a.status))
      .reduce((acc, a) => acc + a.amount, 0),
  );
}
function stats(rows) {
  return (
    '<div class="stats">' +
    [...figures(rows), ["К возмещению", funds(rows), "monitor"]]
      .map(
        ([label, value]) =>
          "<div><small>" +
          tr(label) +
          "</small><strong>" +
          value +
          "</strong></div>",
      )
      .join("") +
    "</div>"
  );
}
function summaryPanel() {
  return (
    '<section class="balance"><div><h2>' +
    tr("Одобрено к возмещению") +
    "</h2><strong>" +
    funds(A) +
    '</strong></div><div class="metrics">' +
    figures(A)
      .map(
        ([label, value, key]) =>
          '<a href="#' +
          key +
          '" data-go="' +
          key +
          '"><b>' +
          value +
          "</b><span>" +
          tr(label) +
          "</span></a>",
      )
      .join("") +
    "</div></section>"
  );
}
function pending() {
  const actions = [
    {
      3: "Исправить заявку",
      5: "Подписать соглашение",
      12: "Проверить задолженность",
    },
    {
      1: "Взять в работу",
      2: "Проверить документы",
      7: "Проверить обязательства",
      12: "Проверить возврат",
    },
    { 4: "Рассмотреть заявку" },
    { 6: "Подписать соглашение" },
    { 1: "Назначить оператора" },
  ][R];
  const todo = A.filter(
    (a) =>
      actions[a.status] && (R !== 1 || a.status === 1 || a.manager === U.id),
  ).sort((a, b) => a.due.localeCompare(b.due));
  return (
    '<section class="card pending"><div class="between"><h2>' +
    tr("Требуют внимания") +
    ' <span class="counter">' +
    todo.length +
    "</span></h2>" +
    (todo.length > 2 ? btn("Все", "alltasks", "arrow-right", "link") : "") +
    '</div><div class="tasks">' +
    (todo.length
      ? todo
          .map(
            (a) =>
              '<a href="#detail:' +
              a.id +
              '" data-go="detail:' +
              a.id +
              '" class="task"><span class="mark s' +
              a.status +
              '">' +
              icon(
                {
                  3: "file-pen-line",
                  5: "pen-line",
                  6: "pen-line",
                  12: "circle-alert",
                }[a.status] || "file-check-2",
              ) +
              "</span><div><b>" +
              tr(actions[a.status]) +
              "</b><small>" +
              h(recordRef(a)) +
              " <span>·</span> " +
              tr(P[a.kind]) +
              '</small></div><div class="deadline">' +
              (a.due
                ? Date.parse(a.due) < Date.now()
                  ? '<span class="overdue">' + tr("Просрочено") + "</span>"
                  : tr("до") +
                    " " +
                    new Date(a.due).toLocaleDateString(lang, {
                      day: "numeric",
                      month: "short",
                    })
                : "") +
              "</div>" +
              icon("chevron-right") +
              "</a>",
          )
          .join("")
      : '<div class="empty">' +
        icon("circle-check") +
        tr("Нет срочных задач") +
        "</div>") +
    "</div></section>"
  );
}
function upcoming() {
  return S.events
    .filter(
      (e) => e.published && e.date >= new Date().toISOString().slice(0, 10),
    )
    .sort((a, b) => a.date.localeCompare(b.date));
}
function eventRow(e) {
  const date = new Date(e.date + "T12:00:00");
  return (
    '<button type="button" class="event" data-go="event:' +
    e.id +
    '"><span class="date">' +
    e.date.slice(-2) +
    "<small>" +
    h(date.toLocaleString(lang, { month: "short" }).replace(".", "")) +
    "</small></span><span><b>" +
    h(e.title) +
    "</b><small>" +
    h(e.city) +
    ", " +
    h(e.country) +
    "</small></span>" +
    icon("chevron-right") +
    "</button>"
  );
}
function home() {
  if (R > 4)
    return (
      "<h1>" +
      tr("Публикации") +
      "</h1>" +
      info(
        "Статей на модерации · " +
          S.posts.filter((v) => !v.published).length +
          " · Событий на модерации · " +
          S.events.filter((v) => !v.published).length,
      ) +
      library()
    );
  const p = U.profile,
    org = R ? tr(U.role) : p.name || tr("Кабинет экспортёра");
  const meta = R
    ? U.name
    : [p.bin ? "ID " + p.bin : "", p.region].filter(Boolean).join("   ·   ");
  return (
    '<div class="between page-heading"><div><h1>' +
    h(org) +
    "</h1>" +
    (meta ? "<p>" + h(meta) + "</p>" : "") +
    "</div>" +
    (!R
      ? btn("Подать заявку", "support", "plus", "primary")
      : btn("Заявки", "apps", "files", "primary")) +
    "</div>" +
    (!R && !p.name
      ? info(
          tr("Заполните профиль компании") +
            " " +
            btn("Мой профиль", "profile", "arrow-right", "link"),
        )
      : "") +
    '<div class="overview">' +
    summaryPanel() +
    pending() +
    "</div>" +
    '<section class="card records"><div class="between"><h2>' +
    tr("Последние заявки") +
    "</h2>" +
    btn("Все заявки", "apps", "arrow-right", "link") +
    "</div>" +
    table(A.slice(0, 5), true) +
    "</section>" +
    '<section class="card calendar"><div class="between"><h2>' +
    tr("Ближайшие события") +
    "</h2>" +
    btn("Все мероприятия", "events", "arrow-right", "link") +
    '</div><div class="dates">' +
    (upcoming().slice(0, 3).map(eventRow).join("") || empty) +
    "</div></section>"
  );
}
function support() {
  return (
    '<section class="service-list">' +
    P.map((p, i) =>
      card(
        p,
        "<p>" +
          [
            "Приложите документы по расходам и проверьте предварительную сумму.",
            "Выберите направление программы и заполните анкету.",
            "Выберите выставку или торговую миссию в календаре.",
          ][i] +
          "</p>",
        btn(
          "Подать заявку",
          i == 2 ? "events" : "new:" + i,
          "arrow-right",
          "primary",
        ),
      ),
    ).join("") +
    "</section>"
  );
}
const profileSpec = {
  name: "Наименование",
  bin: "Учебный идентификатор",
  region: "Регион",
  oked: "ОКЭД",
  size: ["Категория", ["Малый бизнес", "Средний бизнес", "Крупный бизнес"]],
  state: ["Статус", ["Действует", "Реабилитация", "Банкротство", "Ликвидация"]],
  debt: ["Учебная задолженность, ₸", "number"],
  director: "Руководитель",
  address: "Условный адрес",
  site: "Сайт",
  product: "Товар",
  hs: "ТН ВЭД",
  country: "Страна",
  capacity: ["Свободный объём, т", "number"],
  experience: ["Опыт экспорта, лет", "number"],
};
function profile() {
  return R
    ? card("Мой профиль", kv({ Имя: U.name, Email: U.email, Роль: U.role }))
    : card(
        "Профиль компании",
        form(
          "profile",
          fields(profileSpec, U.profile),
          "Сохранить",
          "",
        ),
      ) +
        info(
          "Скоринг готовности · " +
            U.score +
            "/100. " +
            (U.score < 70
              ? "Рекомендуем акселерацию."
              : "Изучите торговые миссии и рынки."),
        );
}
function registry() {
  return (
    '<div class="card stack registry"><div class="toolstrip" id="filters"><input placeholder="Номер, ID, ТН ВЭД, регион…" type="search" id="query" aria-label="Поиск заявок"><select aria-label="Статус" id="status">' +
    options(
      [["", "Все статусы"], ["active", "В работе"], ...T.map((t, i) => [i, t])],
      arg,
    ) +
    '</select><select aria-label="Услуга" id="kind">' +
    options([["", "Все услуги"], ...P.map((p, i) => [i, p])]) +
    '</select><label>С<input aria-label="С" id="from" type="date"></label><label>По<input aria-label="По" id="until" type="date"></label></div><details><summary>Поля Excel</summary><div class="actions" id="cols">' +
    [
      "Номер",
      "Услуга",
      "Статус",
      "Подана",
      "Исполнитель",
      "Компания",
      "ID",
      "Регион",
      "Товар",
      "ТН ВЭД",
      "Категория",
      "Передел",
      "Вид затрат",
      "Возмещение",
      "Соглашение",
      "Дата соглашения",
      "Платёж",
      "План",
      "База",
      "Год 1",
      "Год 2",
      "Исполнение, %",
      "Возврат",
      "Неустойка",
      "Долг",
      "Взыскание",
      "Судебный акт",
    ]
      .map(
        (v) =>
          '<label><input type="checkbox" checked value="' +
          v +
          '">' +
          v +
          "</label>",
      )
      .join("") +
    '</div></details><div id="results" class="stack"></div></div>'
  );
}
function refresh() {
  let s = $("#status").value,
    k = $("#kind").value,
    q = $("#query").value.toLowerCase(),
    f = $("#from").value,
    t = $("#until").value;
  const fields = Object.fromEntries(
    [...document.querySelectorAll("#filters input,#filters select")].map(
      (e) => [e.id, e.value],
    ),
  );
  history.replaceState({ registry: { key: location.hash, fields } }, "");
  let rows = A.filter((a) => {
    let d = (page == "monitor" ? a.agreed : a.submitted || a.at)?.slice(0, 10);
    return (
      (page != "monitor" || (a.agreed && a.kind == 0)) &&
      (!s || (s == "active" ? [1, 2, 4].includes(a.status) : a.status == s)) &&
      (!k || a.kind == k) &&
      (!f || d >= f) &&
      (!t || d <= t) &&
      JSON.stringify([a.profile, a.data, recordRef(a), a.agreement, manager(a)])
        .toLowerCase()
        .includes(q)
    );
  });
  let cols = [...document.querySelectorAll("#cols input:checked")].map(
    (e) => e.value,
  );
  $("#results").innerHTML =
    '<div class="between"><b>Записей · ' +
    rows.length +
    "</b><div class='actions'>" +
    (s || k || q || f || t
      ? btn("Сбросить фильтры", "resetFilters", "x", "link")
      : "") +
    (rows.length && cols.length
      ? link(
          "Excel ↓",
          "registry.xlsx?ids=" +
            rows.map((a) => a.id) +
            "&cols=" +
            encodeURIComponent(cols.join(",")),
        )
      : "") +
    "</div></div>" +
    (page != "apps"
      ? stats(rows) +
        info(
          "Возврат · " +
            money(rows.reduce((s, a) => s + (a.result?.["Возврат"] || 0), 0)) +
            "   /   Долг · " +
            money(rows.reduce((s, a) => s + (a.result?.["Долг"] || 0), 0)),
        ) +
        T.map((t, i) => {
          let n = rows.filter((a) => a.status == i).length;
          return n
            ? "<div>" +
                tr(t) +
                " · " +
                n +
                '<progress value="' +
                n +
                '" max="' +
                rows.length +
                '"></progress></div>'
            : "";
        }).join("")
      : "") +
    table(rows);
  translate($("#results"));
}
const monOwner = {
    base: ["Базовый год", "number"],
    year1: ["Первый год", "number"],
    year2: ["Второй год", "number"],
    force: "Форс-мажор",
  },
  monStaff = {
    indicator: "Показатель",
    target: ["План", "number"],
    order: "Платёжное поручение и дата",
    rate: ["Учебная ставка, %", "number"],
    late: ["Дни просрочки", "number"],
    paid: ["Возвращено, ₸", "number"],
    collection: "Принудительное взыскание",
    court: "Судебный акт",
    note: "Примечание",
  };
function correction(a) {
  const entries = a.history.filter((e) => e.status === 3 && !e.private);
  const first =
    entries
      .slice()
      .reverse()
      .find((e) => e.msg.startsWith("На доработке · ")) || entries[0];
  if (!first) return "";
  return (
    '<section class="info warn correction"><div class="between"><b>' +
    tr("Замечания оператора") +
    " · " +
    h(first.actor) +
    "</b><span>" +
    tr("Срок") +
    " · " +
    dueDate(a) +
    "</span></div>" +
    h(first.msg.replace(/^На доработке · /, "")) +
    "</section>"
  );
}
function processSteps(a) {
  if ([9, 10, 11].includes(a.status)) return "";
  const names = [
    "Подготовка",
    "Проверка",
    "Комиссия",
    "Соглашение",
    a.kind ? "Результат" : "Обязательства",
  ];
  const index = [0, 1, 1, 1, 2, 3, 3, 4, 4, 0, 0, 0, 4][a.status];
  return (
    '<ol class="steps" aria-label="' +
    (index + 1) +
    " / 5 · " +
    h(tr(names[index])) +
    '">' +
    names
      .map((title, i) => {
        const done = i < index || a.status === 8;
        return (
          "<li " +
          (done ? 'class="done"' : index === i ? 'aria-current="step"' : "") +
          "><span>" +
          (done ? icon("check") : i + 1) +
          "</span>" +
          tr(title) +
          "</li>"
        );
      })
      .join("") +
    "</ol>"
  );
}
function detail() {
  let a = by(A, arg);
  if (!a) return empty;
  let d = a.data,
    c = S.config,
    s = a.status,
    edit = !R && [0, 3].includes(s),
    mgr = R == 1 && a.manager == U.id,
    mon = [7, 12].includes(s);
  let spec = {
    product: "Товар",
    hs: "ТН ВЭД",
    country: "Страна",
    type: [
      "Статус экспортёра",
      [
        "Производитель",
        "Торговый представитель",
        "Дочерняя компания",
        "Аффилированная компания",
        "Иное",
      ],
    ],
    ...(a.kind
      ? {
          program: [
            "Программа",
            a.kind == 1
              ? values(c.accelerators)
              : upcoming().map((e) => e.title),
          ],
          contact: "Контакты",
          goal: ["Цель участия", "textarea"],
          experience: "Опыт и рынки",
          volume: "Годовой объём",
        }
      : {
          cost: ["Вид затрат", values(c.costs)],
          level: ["Передел", ["1", "2", "3"]],
          act: "Номер акта",
          date: ["Дата акта", "date"],
          period: "Период",
          sum: ["Затраты, ₸", "number"],
          invoice: "ЭСФ",
          vehicle: "Транспорт / накладная",
          contract: "Договор",
          partner: "Код поставщика",
        }),
    ...Object.fromEntries(values(c.fields).map((v) => ["extra" + v, v])),
  };
  let head =
    '<div class="between caseheading"><div>' +
    btn("Заявки", "backToList", "arrow-left", "link") +
    "<h1>" +
    tr(P[a.kind]) +
    " · " +
    (a.reg || a.id) +
    "</h1></div>" +
    badge(a) +
    "</div>";
  let action = (l, o) => btn(l, "act:" + o, "", "primary");
  let buttons = edit
    ? 
      action("Подтвердить подачу", "submit")
    : "";
  if (!R && [1, 2, 3].includes(s))
    buttons += btn("Отозвать", "act:withdraw", "", "danger");
  if ([1, 4].includes(R) && [1, 2, 3, 7, 12].includes(s))
    buttons += btn("Назначить", "assign", "user-plus");
  if (mgr && s == 2)
    buttons +=
      action("Подписать резюме", "recommend") +
      btn("На доработку", "act:return");
  if (R == 2 && s == 4)
    buttons +=
      action("Одобрить", "approve") +
      btn("На доработку", "act:return") +
      btn("Отклонить", "act:reject", "", "danger");
  if (!R && s == 5) buttons += action("Подписать соглашение", "sign");
  if (R == 3 && s == 6) buttons += action("Подтвердить соглашение", "confirm");
  if (mon && mgr)
    buttons += action("Взыскание", "recover") + btn("Завершить", "act:finish");
  let upload = edit || (mgr && (s == 2 || mon)) || (!R && mon);
  let docs = a.docs
    .slice()
    .reverse()
    .map((f) =>
      item(
        "<b>" +
          h(f.category) +
          "</b> · " +
          (f.active ? h(f.review) : "Архив") +
          '<br><a class="link" href="' +
          outputPrefix +
          "file/" +
          f.id +
          '">' +
          h(f.name) +
          " ↓</a><small>" +
          dt(f.time, true) +
          " " +
          h(f.note) +
          "</small>" +
          (mgr && f.by == a.owner && f.active && (s == 2 || mon)
            ? btn("Проверить", "review:" + f.id, "check", "link")
            : ""),
      ),
    )
    .join("");
  let monView =
    a.agreed && !a.kind
      ? card(
          "Встречные обязательства",
          kv(a.monitor, { ...monOwner, ...monStaff }) +
            (a.result ? info(kv(a.result)) : "") +
            (mon && (mgr || !R)
              ? form(
                  "monitor",
                  fields(mgr ? monStaff : monOwner, a.monitor),
                  "Сохранить",
                )
              : "") +
            (a.result ? btn("Печать расчёта", "print", "printer") : ""),
        )
      : "";
  return (
    head +
    processSteps(a) +
    (s === 3 ? correction(a) : "") +
    '<div class="split"><div class="stack">' +
    card(
      "Данные заявки",
      edit
        ? form(
            "save",
            fields(spec, d),
            "Сохранить",
            a.kind ? link("Пустая анкета", "blank.docx") : "",
          )
        : kv(d, spec),
    ) +
    card(
      "Документы",
      (edit
        ? '<p class="fileHint">' +
          tr(
            "Сохраните форму и добавьте учебные образцы. Предыдущие версии доступны в карточке.",
          ) +
          "</p>"
        : "") + (docs || (edit ? "" : empty)),
      upload ? btn("Добавить образец", "upload", "upload") : "",
    ) +
    monView +
    card(
      "История",
      a.history
        .slice()
        .reverse()
        .map((e) =>
          item(
            "<b>" +
              h(e.actor) +
              "</b> · " +
              dt(e.time, true) +
              "<p>" +
              (e.private ? "Внутренний · " : "") +
              h(e.msg) +
              "</p>" +
              (e.hash
                ? "<small>Учебное подтверждение · " +
                  h(e.hash) +
                  "</small>"
                : ""),
          ),
        )
        .join(""),
      mgr || R <= 3
        ? btn("Комментарий", "comment", "message-square", "link")
        : "",
    ) +
    '</div><div class="stack">' +
    card(
      "Рассмотрение",
      kv({
        Компания: a.profile.name || "—",
        ID: a.profile.bin,
        Исполнитель: manager(a),
        "Начало этапа": dt(a.at, true),
        "Часов на этапе": Math.floor((Date.now() - Date.parse(a.at)) / 3600000),
        Срок: dt(a.due, true),
        Соглашение: a.agreement,
        "Дата соглашения": a.agreed && dt(a.agreed),
        Условия: a.terms,
        Резюме: a.summary,
      }) +
        '<br><div class="actions">' +
        buttons +
        "</div>",
    ) +
    card(
      "Предварительная проверка",
      (!a.kind
        ? "<h2>" + money(a.amount) + "</h2><small>" + h(a.formula) + "</small>"
        : "") +
        a.checks.map((v) => item(h(v))).join("") +
        info("Учебный расчёт. Подтверждение не заменяет ЭЦП.", true),
    ) +
    card(
      "Выгрузить карточку",
      '<div class="actions">' +
        ["pdf", "xlsx", "docx"]
          .map((e) => link(e.toUpperCase(), a.id + "." + e))
          .join("") +
        "</div>" +
        [
          [a.summary, "summary", "Резюме"],
          [a.agreement, "agreement", "Соглашение"],
          [a.monitor.notice, "recovery", "Уведомление о возврате"],
        ]
          .filter((x) => x[0])
          .map(([, k, t]) =>
            item(
              "<b>" +
                t +
                '</b><div class="actions">' +
                ["pdf", "xlsx", "docx"]
                  .map((e) => link(e.toUpperCase(), k + "-" + a.id + "." + e))
                  .join("") +
                "</div>",
            ),
          )
          .join(""),
    ) +
    "</div></div>"
  );
}
function events() {
  return (
    '<div class="actions"><input type="search" class="find" aria-label="Поиск" placeholder="Поиск по стране и названию"><input id="month" type="month" aria-label="Месяц">' +
    (R >= 4 ? btn("Создать", "eventsEdit", "plus", "primary") : "") +
    '</div><div class="grid">' +
    S.events
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date))
      .map(
        (e) =>
          '<section class="card filter" data-date="' +
          h(e.date) +
          '">' +
          eventRow(e) +
          (U.profile.country == e.country
            ? info("Рекомендуем для вашего рынка")
            : "") +
          manage(e, "events") +
          "</section>",
      )
      .join("") +
    "</div>"
  );
}
function manage(e, k) {
  return R >= 4
    ? "<small>" +
        h(e.author) +
        " · " +
        dt(e.at, true) +
        " · " +
        (e.published ? "Опубликовано" : "На модерации") +
        '</small><div class="actions">' +
        btn("Изменить", k + "Edit:" + e.id, "pencil", "link") +
        (R != 5
          ? btn(
              e.published ? "Скрыть" : "Опубликовать",
              k + "Publish:" + e.id,
              "",
              "link",
            )
          : "") +
        (!e.published
          ? btn("Удалить", k + "Delete:" + e.id, "", "danger")
          : "") +
        "</div>"
    : "";
}
function library() {
  return (
    '<div class="actions"><input type="search" class="find" aria-label="Поиск" placeholder="Поиск">' +
    (R >= 4 ? btn("Публикация", "postsEdit", "plus") : "") +
    ([1, 4].includes(R) ? btn("Добавить образец", "knowledge", "upload") : "") +
    "</div>" +
    S.posts
      .map(
        (e) =>
          '<div class="card filter"><h2>' +
          h(e.title) +
          "</h2><p>" +
          h(e.body) +
          "</p>" +
          manage(e, "posts") +
          "</div>",
      )
      .join("") +
    S.knowledge
      .map(
        (f) =>
          '<div class="card filter"><a class="link" href="' +
          outputPrefix +
          "file/" +
          f.id +
          '">' +
          h(f.name) +
          " ↓</a> " +
          h(f.topic) +
          "<small>" +
          h(f.author) +
          " · " +
          dt(f.time) +
          "</small></div>",
      )
      .join("") +
    help()
  );
}
function companies() {
  let crm = page == "crm";
  return (
    '<input type="search" class="find" aria-label="Поиск" placeholder="ID, регион или название">' +
    ((crm ? S.crm || [] : S.companies.map((profile) => ({ profile })))
      .map(
        (v) =>
          '<section class="card filter"><h2>' +
          h(v.profile.name || "Профиль не заполнен") +
          "</h2>" +
          kv(v.profile, profileSpec) +
          (crm
            ? info(
                "Скоринг · " +
                  v.score +
                  "/100 · " +
                  (v.score < 70 ? "Акселерация" : "Торговые миссии"),
              )
            : "") +
          (crm && R == 4
            ? btn(
                v.published ? "Снять с публикации" : "Опубликовать компанию",
                "company:" + v.id,
              )
            : "") +
          "</section>",
      )
      .join("") || empty)
  );
}
const dealFields = {
  product: "Товар",
  partner: "Контрагент",
  country: "Страна",
  route: "Маршрут",
  carrier: "Перевозчик",
  tracking: "Номер накладной",
  status: [
    "Этап",
    ["Планирование", "В пути", "Таможня", "Доставлено", "Отменено"],
  ],
  price: ["Сумма", "number"],
  currency: ["Валюта", ["KZT", "USD", "EUR", "CNY"]],
  payment: [
    "Статус оплаты",
    ["Ожидается", "В обработке", "Оплачено", "Возврат"],
  ],
};
function deals() {
  return (
    info("Статусы ведутся вручную. Переводы не выполняются.") +
    (!R ? btn("Создать", "deal", "plus", "primary") : "") +
    (S.deals
      .map((v) =>
        card(
          v.data.product,
          kv(v.data, dealFields) +
            v.history
              .map(
                (e) =>
                  "<small>" +
                  h(e.author) +
                  " · " +
                  dt(e.time, true) +
                  " · " +
                  h(e.data.status) +
                  " / " +
                  h(e.data.payment) +
                  "</small>",
              )
              .join(""),
          R <= 1 ? btn("Изменить", "deal:" + v.id) : "",
        ),
      )
      .join("") || empty)
  );
}
function help() {
  return card(
    "Как пользоваться сервисом",
    [
      [
        "Как подать заявку?",
        "Заполните профиль через меню под своим именем. В разделе «Меры поддержки» выберите услугу. Сохраните форму, прикрепите документы и подтвердите подачу.",
      ],
      [
        "Что приложить?",
        "Для возмещения нужны " +
          S.config.required +
          ". Для миссий и акселерации заполните анкету из карточки. Вместо личных документов используйте учебные образцы.",
      ],
      [
        "Как исправить заявку?",
        "Прочитайте историю, сохраните исправления и повторно подайте заявку до указанного срока. Добавьте новый образец в ту же категорию.",
      ],
      [
        "Кто рассматривает заявку?",
        "Оператор проверяет документы и готовит резюме. Комиссия принимает решение. После одобрения соглашение подтверждают заявитель и представитель.",
      ],
      [
        "Как проверить процесс?",
        "Используйте «Сменить роль» на учебном стенде. Сброс примеров доступен в меню профиля. Изменения хранятся в текущей вкладке. Записи с номерами 101–104 созданы для знакомства с интерфейсом. Используйте только вымышленные данные.",
      ],
      [
        "Откуда берутся суммы и прогнозы?",
        "Учебные ставки настраивает администратор. Для анализа рынков используются модельные ряды. Данные государственных систем и юридически значимая подпись недоступны.",
      ],
    ]
      .map(
        ([q, a]) =>
          '<details class="item"><summary>' +
          h(q) +
          "</summary><p>" +
          h(a) +
          "</p></details>",
      )
      .join(""),
  );
}
function notice() {
  return card(
    "История",
    S.notices
      .slice()
      .reverse()
      .map((n) =>
        item(
          "<small>" +
            dt(n.time, true) +
            "</small>" +
            btn(n.msg, "detail:" + n.id, "", "link"),
        ),
      )
      .join("") || empty,
    btn("Отметить прочитанными", "seen", "check-check"),
  );
}
const settings = {
  costs: "Виды затрат через запятую",
  rates: "Ставки по порядку, %",
  levels: "Коэффициенты переделов 1, 2, 3 в %",
  cap: "Лимит за год, ₸",
  days: "Рассмотрение, дней",
  fix: "Исправления, дней",
  period: "Мониторинг, дней",
  notice: "До срока уведомления, часов",
  categories: "Категории файлов",
  required: "Обязательные категории возмещения",
  fields: "Поля через запятую (* в конце для обязательных)",
  template: "Заголовок резюме",
  accelerators: "Программы акселерации",
};
function admin() {
  if (R != 4) return empty;
  return (
    card(
      "Пользователи и нагрузка",
      S.users
        .map((v) =>
          item(
            '<div class="between"><div><b>' +
              h(v.name) +
              "</b><small>" +
              h(v.role) +
              (v.role == S.roles[1]
                ? " · В работе " +
                  A.filter(
                    (a) =>
                      a.manager == v.id && [2, 3, 7, 12].includes(a.status),
                  ).length
                : "") +
              (!v.enabled ? " · Заблокирован" : "") +
              "</small></div>" +
              (v.id != U.id && (!S.demo || +v.id > 7)
                ? btn("Изменить", "user:" + v.id)
                : "") +
              "</div>",
          ),
        )
        .join(""),
    ) +
    card("Конструктор и правила", form("config", fields(settings, S.config))) +
    card(
      "Ранее возмещённые расходы",
      form(
        "archive",
        info("Добавьте пример записи в архив. Шаблон Excel доступен для ознакомления."),
        "Добавить образец",
        link("Шаблон", "archive.xlsx"),
      ) +
        S.archive
          .map((v) =>
            item(
              h(v.reg) +
                " · " +
                h(v.profile.name) +
                " · " +
                h(v.data.act) +
                " · " +
                money(v.amount),
            ),
          )
          .join(""),
    ) +
    card(
      "Журнал действий",
      '<div class="scroll"><table><thead><tr><th>Дата</th><th>ID</th><th>Действие</th><th>Режим</th></tr></thead><tbody>' +
        S.audit
          .map(
            (row) =>
              "<tr>" +
              row.map((v) => "<td>" + h(v) + "</td>").join("") +
              "</tr>",
          )
          .join("") +
        "</tbody></table></div>",
    )
  );
}
const fileInput = () => '<p class="wide">Демо создаст вымышленный документ. Файлы с устройства не запрашиваются.</p>';
async function run(task) {
  if (busy) return;
  busy = true;
  try {
    await task();
  } catch (e) {

    if (!root.querySelector("main,form")) {
      root.innerHTML =
        '<div class="auth stack"><h1>Не удалось открыть кабинет</h1><p>Перезапустите демо.</p><a class="btn outline" href="./index.html">Повторить</a></div>';
    }
    if (modal.open) {
      $("#err").textContent = e.message;
      modal.scrollTop = 0;
    } else toast(e.message);
  } finally {
    busy = false;
  }
}
function dataOf(f) {
  return Object.fromEntries(new FormData(f));
}
function draft(kind, program = "") {
  let { product = "", hs = "", country = "" } = U.profile;
  return change(
    {
      op: "new",
      kind: +kind,
      data: {
        product,
        hs,
        country,
        program:
          program || (+kind === 1 ? values(S.config.accelerators)[0] : ""),
      },
    },
    null,
    "created",
  );
}
async function handle(key) {
  if (
    $("form[data-dirty]") &&
    (Object.hasOwn(nav, key.split(":")[0]) ||
      key.startsWith("demo:") ||
      key === "logout") &&
    !confirm("Изменения не сохранены. Покинуть страницу?")
  )
    return;
  let [op, id] = key.split(":"),
    a = by(A || [], arg);
  if (
    ["act", "upload", "verify"].includes(op) &&
    $("[data-form=save]")?.dataset.dirty
  )
    return toast("Сначала сохраните изменения в форме");
  if (op === "backToList") {
    if (
      $("form[data-dirty]") &&
      !confirm("Изменения не сохранены. Покинуть страницу?")
    )
      return;
    if (previousRegistry) history.back();
    else go("apps");
    return;
  }
  if (op === "resetFilters") {
    document
      .querySelectorAll("#filters input,#filters select")
      .forEach((e) => (e.value = ""));
    refresh();
    $("#query").focus();
    return;
  }
  if (op == "close") return modal.close();
  if (op === "skip") return $("#view").focus();
  if (op === "alltasks")
    return popup("Требуют внимания", $(".tasks").innerHTML);
  if (op === "menu")
    return popup(
      "Навигация",
      '<div class="drawer">' +
        navigation() +
        btn("Помощь", "help", "circle-help", "") +
        btn("Для слабовидящих", "big", "eye", "") +
        (S.demo ? btn("Сменить роль", "roles", "repeat-2", "") : "") +
        "</div>",
    );
  if (op == "big") {
    sessionStorage.exportDemoBig = sessionStorage.exportDemoBig == "1" ? "0" : "1";
    document.body.classList.toggle("big");
    modal.close();
    return;
  }
  if(op==="resetDemo"){
    if(!confirm('Начать заново? Все изменения демо в этой вкладке будут удалены.'))return;
    await request({op:"reset"});await load();modal.close();history.replaceState(null,"","#home");render();scrollTo(0,0);return
  }
  if (op == "demo" || op == "logout") {
    sessionStorage.exportDemoEntered = "1";
    await request({ op, id });
    await load();
    modal.close();
    go("home");
    return;
  }
  if (op == "account")
    return popup(
      U.name,
      '<div class="stack">' +
        btn("Мой профиль", "profile", "user") +
        (S.demo ? btn("Сменить роль", "roles", "repeat") : "") +
        btn("Сбросить демо","resetDemo","rotate-ccw") + btn("К выбору роли", "logout", "log-out") +
        "</div>",
    );
  if (op == "roles")
    return popup(
      "Сменить роль",
      '<div class="grid">' +
        S.roles
          .map((r, i) =>
            btn(r, "demo:" + (i + 1), "user", i == R ? "primary" : "outline"),
          )
          .join("") +
        "</div>",
    );
  if (op == "seen") return change({ op });
  if (op == "new") return draft(id);
  if (op == "print") return window.print();
  if (op == "event") {
    let e = by(S.events, id);
    return popup(
      e.title,
      '<div class="stack">' +
        info(h(e.city) + " · " + h(e.country) + " · " + dt(e.date)) +
        "<p>" +
        h(e.body) +
        "</p>" +
        (!R && upcoming().includes(e)
          ? btn("Подать заявку", "mission:" + id, "plus", "primary")
          : "") +
        "</div>",
    );
  }
  if (op == "mission") return draft(2, by(S.events, id).title);
  if (op == "user") {
    let v = by(S.users, id);
    return popup(
      v.name,
      form(
        key,
        fields(
          { role: ["Роль", S.roles], enabled: ["Активен", ["Да", "Нет"]] },
          { role: v.role, enabled: v.enabled ? "Да" : "Нет" },
        ),
      ),
    );
  }
  if (op == "company")
    return change({
      op: "publishCompany",
      id,
      publish: !by(S.crm, id).published,
    });
  if (op == "deal")
    return popup(
      "Сделка",
      form(key, fields(dealFields, by(S.deals, id)?.data)),
    );
  if (op == "knowledge")
    return popup(
      "База знаний",
      form(
        key,
        fields({ topic: ["Тема и ключевые слова", "text", true] }) +
          fileInput(
            "Общий документ для всех пользователей",
            ".pdf,.docx,.xlsx",
          ),
        "Добавить образец",
      ),
    );
  if (/^(events|posts)Edit$/.test(op)) {
    let k = op.replace("Edit", "");
    return popup(
      k == "events" ? "Мероприятие" : "Публикация",
      form(
        k + ":" + (id || ""),
        fields(
          {
            title: ["Название", "text", true],
            ...(k == "events"
              ? {
                  city: "Город",
                  country: "Страна",
                  date: ["Дата", "date", true],
                }
              : {}),
            body: ["Описание", "textarea"],
          },
          by(S[k], id),
        ),
        "На модерацию",
      ),
    );
  }
  if (/^(events|posts)(Publish|Delete)$/.test(op)) {
    let k = op.startsWith("events") ? "events" : "posts";
    if (op.endsWith("Delete") && !confirm("Удалить запись?")) return;
    return change({
      op: k,
      id,
      action: op.endsWith("Delete") ? "delete" : "publish",
    });
  }
  if (op == "expert")
    return popup(
      "Экспертное заключение",
      form(
        key,
        fields({ msg: ["Комментарий", "textarea", true] }),
        "Подтвердить отчёт",
      ),
    );
  if (op == "csv") return marketCSV();
  if (op == "assign")
    return popup(
      "Исполнитель",
      form(
        op,
        fields({
          manager: [
            "Оператор",
            S.users
              .filter((v) => v.role == S.roles[1] && v.enabled)
              .map((v) => [
                v.id,
                v.name +
                  " · " +
                  A.filter((b) => b.manager == v.id && b.status == 2).length +
                  " на рассмотрении",
              ]),
            true,
          ],
        }),
        "Назначить",
      ),
    );
  if (op == "review")
    return popup(
      "Проверка документа",
      form(
        key,
        fields({
          decision: ["Решение", ["Принят", "Замечание"]],
          msg: ["Комментарий", "textarea"],
        }),
      ),
    );
  if (op == "comment")
    return popup(
      "Комментарий",
      form(
        op,
        fields({ msg: ["Текст", "textarea", true] }) +
          (R
            ? '<label class="check"><input type="checkbox" name="private"> Только для сотрудников</label>'
            : ""),
      ),
    );
  if (op == "upload")
    return popup(
      "Добавить образец",
      form(
        op,
        fields({
          category: [
            "Категория",
            R
              ? ["Ответ"]
              : [7, 12].includes(a.status)
                ? ["Мониторинг"]
                : Array.from(
                    new Set([
                      ...(a.kind ? ["Анкета"] : []),
                      ...values(S.config.categories),
                    ]),
                  ),
          ],
        }) + fileInput(),
        "Добавить образец",
      ),
    );
  if (op == "act") {
    let labels = {
      submit: "Подача заявки",
      withdraw: "Отзыв заявки",
      recommend: "Резюме проекта",
      approve: "Условия соглашения",
      reject: "Причина отказа",
      return: "Замечания",
      sign: "Соглашение",
      confirm: "Подтверждение соглашения",
      recover: "Взыскание",
      finish: "Завершение",
    };
    return popup(
      labels[id],
      info(
        "Учебная операция без ЭЦП. " +
          h(a.reg || a.id) +
          " · " +
          money(a.amount),
        true,
      ) +
        form(
          key,
          fields({
            msg: [
              id == "recommend"
                ? "Заключение по проверке"
                : id == "approve"
                  ? "Условия соглашения"
                  : "Комментарий",
              "textarea",
              ["recommend", "return", "reject"].includes(id),
            ],
          }),
          "Подтвердить",
        ),
    );
  }
  if (Object.hasOwn(nav, op)) {
    modal.close();
    go(key);
  }
}
async function send(f) {
  let [op, id] = f.dataset.form.split(":"),
    d = dataOf(f),
    file = d.file;
  delete d.file;
  if (op == "act") return change({ op: id, confirm: true, ...d });
  if (op == "expert")
    return change({ op, data: { ...d, report: JSON.stringify(market) } });
  if (
    ["review", "assign", "comment", "knowledge", "archive", "upload"].includes(
      op,
    )
  )
    return change({ op, ...d, file: id }, file);
  return change({ op, ...(id ? { id } : {}), data: d });
}
document.addEventListener("submit", (e) => {
  e.preventDefault();
  run(async () => {
    const submit = e.submitter;
    if (submit) submit.disabled = true;
    try {
      await send(e.target);
    } finally {
      if (submit) submit.disabled = false;
    }
  });
});
document.addEventListener("click", (e) => {
  const dl=e.target.closest('a[href^="#download/"]');
  if(dl){e.preventDefault();run(()=>demoReport(dl.getAttribute("href").slice(outputPrefix.length)));return}

  const target = e.target.closest("[data-go]");
  if (target) {
    if (
      target.tagName === "A" &&
      (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0)
    )
      return;
    e.preventDefault();
    run(() => handle(target.dataset.go));
  } else if (
    e.target.closest("tr[data-entry]") &&
    !window.getSelection().toString()
  )
    run(() =>
      handle("detail:" + e.target.closest("tr[data-entry]").dataset.entry),
    );
});
window.addEventListener("beforeunload", (e) => {
  if ($("form[data-dirty]")) {
    e.preventDefault();
    e.returnValue = "";
  }
});
document.addEventListener("input", (e) => {
  let edit = e.target.closest("[data-form=save]");
  if (edit) edit.dataset.dirty = "1";
  if (e.target.closest("#filters,#cols")) refresh();
  if (e.target.matches(".find,#month"))
    document
      .querySelectorAll(".filter")
      .forEach(
        (v) =>
          (v.hidden =
            !v.textContent
              .toLowerCase()
              .includes($(".find").value.toLowerCase()) ||
            ($("#month") && !v.dataset.date.startsWith($("#month").value))),
      );
  if (e.target.closest("#market")) calculate();
});
document.addEventListener("change", (e) => {
  if (e.target.id == "lang") {
    let dirty = $("[data-form=save]")?.dataset.dirty;
    sessionStorage.exportDemoLang = lang = e.target.value;
    let data = [
      ...document.querySelectorAll("#view input,#view select,#view textarea"),
    ].map((v) => [v.value, v.checked]);
    render();
    document
      .querySelectorAll("#view input,#view select,#view textarea")
      .forEach((v, i) => {
        if (data[i] && v.type != "file") [v.value, v.checked] = data[i];
      });
    if (dirty) $("[data-form=save]").dataset.dirty = "1";
    if ($("#filters")) refresh();
    if ($("#market")) calculate();
  }
});
let previousRegistry = false;
window.onhashchange = (event) => {
  previousRegistry =
    /^#(apps|monitor|reports)(:|$)/.test(new URL(event.oldURL).hash) &&
    location.hash.startsWith("#detail:");
  render();
  $("#view")?.focus({ preventScroll: true });
  scrollTo(0, 0);
};
run(async () => {
  await load();
  if (S.demo && !U && !sessionStorage.exportDemoEntered) {
    sessionStorage.exportDemoEntered = "1";
    await request({ op: "demo", id: "1" });
    await load();
  }
  render();
});
