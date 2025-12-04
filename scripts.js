/* ================================
   NAVBAR — Mobile Toggle
================================ */
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".main-nav");
const bodyEl   = document.body;

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("open");
    navMenu.classList.toggle("open");
    bodyEl.classList.toggle("nav-open");

    const expanded = navToggle.classList.contains("open");
    navToggle.setAttribute("aria-expanded", expanded);
  });
}

document.addEventListener("click", (e) => {
  if (
    bodyEl.classList.contains("nav-open") &&
    !navMenu.contains(e.target) &&
    !navToggle.contains(e.target)
  ) {
    navToggle.classList.remove("open");
    navMenu.classList.remove("open");
    bodyEl.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll(".main-nav .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("open");
    navMenu.classList.remove("open");
    bodyEl.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});


/* ================================
   SMOOTH SCROLL
================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});


/* ================================
   HERO NIGHT LESSON — Auto Update
================================ */

// عناصر الكارد
const cardTitle = document.querySelector(".hero-card-title");
const cardMain = document.querySelector(".hero-card-main");
const cardTime = document.querySelector(".hero-card-time");
const cardTags = document.querySelector(".hero-card-footer");

/* -------------
   جدول الدروس (واحد فقط!)
------------- */
const lessons = {
  0: {
    title: "درس الليلة",
    lesson: "مصطلح الحديث",
    teacher: "الأستاذ مصطفى حمد",
    tag: "درس علمي",
    live: true,
    weekday: "SU",
  },
  1: {
    title: "درس الليلة",
    lesson: "أصول الفقه",
    teacher: "الشيخ محمد الحسن الشرقاوي",
    tag: "محاضرة",
    live: true,
    weekday: "MO",
  },
  2: {
    title: "درس الليلة",
    lesson: "السيرة النبوية",
    teacher: "الدكتور عبد الكبير",
    tag: "درس السيرة",
    live: false,
    weekday: "TU",
  },
  3: {
    title: "درس الليلة",
    lesson: "التجويد",
    teacher: "الأستاذ يوسف رشيد",
    tag: "الدرس التطبيقي",
    live: true,
    weekday: "WE",
  },
  4: {
    title: "درس الليلة",
    lesson: "درس أسبوعي متنوع",
    teacher: "الشيخ محمد الحسن الشرقاوي",
    tag: "درس فقهي",
    live: false,
    weekday: "TH",
  },
  5: {
    title: "درس الليلة",
    lesson: "العقيدة",
    teacher: "الأستاذ عبد الكريم حمد",
    tag: "درس العقيدة",
    live: true,
    weekday: "FR",
  },
  6: {
    title: "درس الليلة",
    lesson: "اللغة العربية والنحو",
    teacher: "الأستاذ عبد الكريم العاطفي",
    tag: "درس اللغة",
    live: false,
    weekday: "SA",
  },
};


/* ================================
   Update Hero Card According to Day
================================ */

const today = new Date().getDay();
const todayLesson = lessons[today];

if (cardTitle && cardMain && cardTime && cardTags && todayLesson) {
  cardTitle.textContent = todayLesson.title;
  cardMain.textContent = `${todayLesson.lesson} — ${todayLesson.teacher}`;
  cardTime.textContent = "بعد صلاة العشاء بـ30 دقيقة";

  cardTags.innerHTML = `
    <span class="hero-card-tag">${todayLesson.tag}</span>
    ${
      todayLesson.live
        ? `<span class="hero-card-tag hero-card-tag-live">مباشر</span>`
        : `<span class="hero-card-tag">مسجل</span>`
    }
  `;
}


/* ================================
   ICS AUTO GENERATOR
================================ */
const addCalendarBtn = document.getElementById("addToCalendar");

if (addCalendarBtn) {
  addCalendarBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const lesson = lessons[today];
    if (!lesson) return;

    const eventTitle = `${lesson.lesson} — ${lesson.teacher}`;
    const description = `درس الليلة: ${lesson.lesson}\nالشيخ: ${lesson.teacher}\nيبدأ بعد صلاة العشاء بـ30 دقيقة.\nمن تنظيم جمعية النهضة`;

    let start = new Date();
    start.setHours(20, 30, 0);

    let end = new Date();
    end.setHours(21, 30, 0);

    const dtStart = start.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const dtEnd = end.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const dtStamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

    const icsContent = `
BEGIN:VCALENDAR
VERSION:2.0
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
DTSTAMP:${dtStamp}
DTSTART:${dtStart}
DTEND:${dtEnd}
SUMMARY:${eventTitle}
DESCRIPTION:${description}
LOCATION:قاعة الدروس - جمعية النهضة
RRULE:FREQ=WEEKLY;BYDAY:${lesson.weekday}
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `lesson-${today}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  });
}


/* ================================
   FADE-IN Animation
================================ */
const faders = document.querySelectorAll(".fade-in");

const appearOptions = { threshold: 0.2 };

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => appearOnScroll.observe(fader));