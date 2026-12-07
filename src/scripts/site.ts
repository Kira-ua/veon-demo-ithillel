// Small progressive enhancements. The page works and shows all content without this script.

// 1. Live call status by Kyiv time (W-F021: weekdays 10–21, weekends 10–19).
function kyivNow(): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Kyiv", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return { day: days.indexOf(get("weekday")), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}
function updateStatus(): void {
  const { day, minutes } = kyivNow();
  const weekend = day === 0 || day === 6;
  const close = weekend ? 19 : 21;
  const open = minutes >= 600 && minutes < close * 60;
  const text = open ? `На зв'язку до ${close}:00` : "Зараз неробочий час, дзвоніть з 10:00";
  document.querySelectorAll<HTMLElement>("[data-status]").forEach((el) => {
    el.classList.toggle("is-open", open);
    el.classList.toggle("is-closed", !open);
    const t = el.querySelector<HTMLElement>("[data-status-text]");
    if (t) t.textContent = text;
  });
}
updateStatus();
window.setInterval(updateStatus, 60_000);

// 2. Mobile menu: close after choosing an anchor or pressing Escape.
const mnav = document.querySelector<HTMLDetailsElement>("[data-mnav]");
if (mnav) {
  mnav.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a[href^='#']")) mnav.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mnav.open) {
      mnav.open = false;
      mnav.querySelector("summary")?.focus();
    }
  });
}

// 3. Directions index: one row open at a time.
const rows = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-acc]"));
rows.forEach((btn) => {
  const panel = document.getElementById(btn.getAttribute("aria-controls") ?? "");
  if (!panel) return;
  btn.setAttribute("aria-expanded", "false");
  panel.hidden = true;
  btn.addEventListener("click", () => {
    const willOpen = btn.getAttribute("aria-expanded") !== "true";
    rows.forEach((other) => {
      const p = document.getElementById(other.getAttribute("aria-controls") ?? "");
      other.setAttribute("aria-expanded", "false");
      other.closest("li")?.classList.remove("is-open");
      if (p) p.hidden = true;
    });
    if (willOpen) {
      btn.setAttribute("aria-expanded", "true");
      btn.closest("li")?.classList.add("is-open");
      panel.hidden = false;
    }
  });
});

// 4. Mobile call bar: shown after the first screen, hidden in #kontakty. 5. Active menu item.
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const start = document.getElementById("start");
const contacts = document.getElementById("kontakty");
if ("IntersectionObserver" in window) {
  let pastStart = false;
  let inContacts = false;
  const sync = () => bar?.classList.toggle("is-shown", pastStart && !inContacts);
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.target === start) pastStart = !e.isIntersecting && e.boundingClientRect.top < 0;
      if (e.target === contacts) inContacts = e.isIntersecting;
    }
    sync();
  });
  if (start) io.observe(start);
  if (contacts) io.observe(contacts);

  const links = new Map<string, HTMLAnchorElement>();
  document.querySelectorAll<HTMLAnchorElement>("[data-nav]").forEach((a) => links.set(a.hash.slice(1), a));
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const a = links.get(e.target.id);
      if (a && e.isIntersecting) {
        links.forEach((l) => { l.classList.remove("is-active"); l.removeAttribute("aria-current"); });
        a.classList.add("is-active");
        a.setAttribute("aria-current", "true");
      }
    }
  }, { rootMargin: "-40% 0px -55% 0px" });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  // Back at the first screen: no section of the menu is current.
  const clear = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) links.forEach((l) => { l.classList.remove("is-active"); l.removeAttribute("aria-current"); });
  }, { rootMargin: "-40% 0px -55% 0px" });
  if (start) clear.observe(start);
} else {
  bar?.classList.add("is-shown");
}
