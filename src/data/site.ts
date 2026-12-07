// Client data for the homepage — only from veon/client.json (facts W-F…) and design/concept.md.
export const PHONE = "+38 073 100 23 41";
export const TEL = "tel:+380731002341";
export const EMAIL = "online@ithillel.ua";
export const MAILTO = `mailto:${EMAIL}`;
export const MAILTO_TEAM = `mailto:${EMAIL}?subject=${encodeURIComponent("Навчання для команди")}`;
export const TELEGRAM = "https://telegram.me/ithillel_events";

export const NAV = [
  { href: "#napriamy", label: "Напрями" },
  { href: "#bezkoshtovno", label: "Безкоштовний старт" },
  { href: "#navchannia", label: "Як навчаємось" },
  { href: "#oplata", label: "Оплата і гарантія" },
  { href: "#formaty", label: "Інші формати" },
  { href: "#kontakty", label: "Контакти" },
];

// Confirmed profiles only (client.json socials, status confirmed).
export const SOCIALS = [
  { href: "https://www.instagram.com/hillel_itschool/", label: "Instagram" },
  { href: "https://www.facebook.com/Hillel.IT.School", label: "Facebook" },
  { href: "https://www.youtube.com/user/HillelITSchool", label: "YouTube" },
  { href: "https://www.tiktok.com/@hillel_it_school", label: "TikTok" },
];

// 10 напрямів (company.business_lines); course lines — the school's own catalogue texts on its current homepage.
export const DIRECTIONS = [
  { name: "Програмування", short: "Back-end, Front-end, DevOps", text: "Курси Back-end, Front-end і DevOps." },
  { name: "Тестування", short: "QA Manual, QA Automation, ISTQB", text: "QA Manual та QA Automation на Java, Python і JavaScript, а також підготовка до сертифікації ISTQB." },
  { name: "Менеджмент", short: "Project і Product Management, бізнес-аналіз, HR", text: "Project та Product Management, бізнес-аналіз, Game дизайн, а також рекрутинг та HR." },
  { name: "Маркетинг", short: "Інтернет-маркетинг, SMM", text: "Курси інтернет-маркетингу та SMM." },
  { name: "Дизайн", short: "Web-дизайн, UI/UX", text: "Основи Web-дизайну та UI/UX дизайн." },
  { name: "Штучний інтелект", short: "AI, агенти, AI для бізнесу", text: "Курси з AI, агентів і AI для бізнесу." },
  { name: "Defence tech", short: "Кібербезпека, комп'ютерний зір, логістика", text: "Курси для оборонної галузі: кібербезпека, комп'ютерний зір і ШІ, логістика, управління проєктами та продуктом, тестування." },
  { name: "Англійська мова", short: "Для дорослих, від 16 років", text: "Курси англійської мови від 16 років." },
];

export const SPRINTS = [
  "Project Management Start", "Internet Marketing Start", "JavaScript Start", "Java Start", "C# Start",
  "SMM Start", "Front-end Start", "Python Start", "QA Start", "UI/UX Start",
];

// W-F001
export const TIMELINE = [
  { when: "11.2012", what: "Одеса, перший офіс" },
  { when: "12.2013", what: "Другий офіс в Одесі" },
  { when: "02.2014", what: "Дніпро" },
  { when: "10.2014", what: "Київ" },
  { when: "03.2017", what: "Харків" },
  { when: "03.2020", what: "Online Школа" },
];

// W-F017
export const REVIEWS = [
  { where: "на сайті школи", count: "2000+" },
  { where: "на DOU", count: "800+" },
  { where: "у Facebook", count: "600+" },
  { where: "на Google Картах, оцінка 4.93", count: "1500+" },
];

// W-F015
export const AWARDS = [
  { when: "березень 2015", what: "IT Education Awards" },
  { when: "червень 2021", what: "Сертифікація ISO 9001" },
  { when: "травень 2024", what: "Ukrainian Business Award — викладання QA" },
  { when: "липень 2024", what: "Forbes Next 250" },
  { when: "жовтень 2024", what: "Ukrainian Business Award — програмування" },
  { when: "вересень 2025", what: "Ukrainian Business Award — вебдизайн" },
];
