// settings

const place = {
  city: "Toronto",
  country: "Canada",
  latitude: null,
  longitude: null,
  label: null
};

function placeLabel() {
  if (place.latitude !== null) return place.label || "Your location";
  return place.city + ", " + place.country;
}

const METHOD = 2; // isna
const SCHOOL = 1; // hanafi

const MOVE_TIME = 1400; // ms

// fallback
const ILLUSTRATIVE_TIMES = {
  Fajr: "06:20",
  Sunrise: "07:40",
  Dhuhr: "12:12",
  Asr: "15:01",
  Maghrib: "16:42",
  Isha: "18:14"
};

// prayers

// sun position
const PRAYERS = [
  {
    key: "fajr",
    sources: [
      { label: "Wikipedia, “Fajr prayer”", url: "https://en.wikipedia.org/wiki/Fajr_prayer" },
      { label: "PBS Religion & Ethics, “Wudu: Islamic Washing Before Prayer”", url: "https://www.pbs.org/wnet/religionandethics/?p=29054" },
      { label: "AlAdhan, Prayer Times API", url: "https://aladhan.com/prayer-times-api" }
    ],
    arabic: "الفجر",
    meaning: "Arabic for “dawn”",
    when: "Dawn to sunrise",
    units: "2 rakat (units of prayer)",
    about: "Fajr begins at dawn and ends at sunrise. In summer, that can mean waking up hours before school or work. Some Muslims set an alarm, make wudu (a ritual wash), pray and go back to sleep.",
    name: "Fajr",
    period: "Dawn",
    t: 0.14,
    reflection:
      "Most of the city is still asleep when the time for Fajr comes in. " +
      "You get up in the dark, make wudu with cold water and pray before the sky turns pink. " +
      "The first thing you do today is for God, before you even check your phone."
  },
  {
    key: "dhuhr",
    sources: [
      { label: "Wikipedia, “Salah times”", url: "https://en.wikipedia.org/wiki/Salah_times" },
      { label: "Britannica, “Jumʿah”", url: "https://www.britannica.com/topic/jumah" }
    ],
    arabic: "الظهر",
    meaning: "Arabic for “midday”",
    when: "Midday to mid-afternoon",
    units: "4 rakat (units of prayer)",
    about: "Dhuhr lands in the middle of a school or work day, so Muslims find somewhere quiet to pray: a campus prayer room, an empty classroom, a stairwell. On Fridays it is replaced by Jumu'ah, a prayer held together at a mosque with a short sermon.",
    name: "Dhuhr",
    period: "Midday",
    t: 0.5,
    reflection:
      "Dhuhr arrives in the middle of everything, between a lecture and lunch or a meeting and an email. " +
      "You step away from the desk for ten minutes and stand still. " +
      "The work will still be there when you come back."
  },
  {
    key: "asr",
    sources: [
      { label: "SeekersGuidance, “Why Does the Hanafi School Differ regarding the Prayer Times?”", url: "https://seekersguidance.org/answers/hanafi-fiqh/why-does-the-hanafi-school-differ-regarding-the-prayer-times/" },
      { label: "Quran.com, “Surah Al-ʿAsr: Info”", url: "https://quran.com/en/surah/al-asr/info" }
    ],
    arabic: "العصر",
    meaning: "Arabic for “afternoon”; it also means “time”",
    when: "Late afternoon to sunset",
    units: "4 rakat (units of prayer)",
    about: "Asr comes in the late afternoon, once shadows have grown long. It lands in the busiest part of the day, which makes it the easiest prayer to push back to “after this one thing.” The Qur'an has a three-verse chapter with the same name, Al-Asr, which opens with God swearing by time.",
    name: "Asr",
    period: "Afternoon",
    t: 0.7,
    reflection:
      "By Asr your shadow stretches to about twice your height and most of the day is already spent. " +
      "The Qur'an has a three-verse chapter called Al-Asr, the same word as this prayer. " +
      "It opens with God swearing by time. " +
      "You still have a few hours left, and you get to decide what goes into them."
  },
  {
    key: "maghrib",
    sources: [
      { label: "The National, “Maghrib, Arabic word for sunset, marks a significant and specific time”", url: "https://www.thenationalnews.com/weekend/2023/04/14/maghrib-arabic-word-for-sunset-marks-a-significant-and-specific-time/" },
      { label: "Wikipedia, “Maghrib prayer”", url: "https://en.wikipedia.org/wiki/Maghrib_prayer" },
      { label: "Britannica, “Ifṭār”", url: "https://www.britannica.com/topic/iftar" }
    ],
    arabic: "المغرب",
    meaning: "Arabic for “sunset”, from the same root as the word for “west”",
    when: "Sunset to nightfall",
    units: "3 rakat (units of prayer)",
    about: "Maghrib has one of the shortest windows of the day, so whatever people are doing stops for it. In Ramadan it is when the day's fast ends, traditionally with a date and a glass of water before praying. Families often pray it together at home.",
    name: "Maghrib",
    period: "Sunset",
    t: 0.84,
    reflection:
      "The sun drops behind the hills and, in Ramadan, the fast ends with a date and a glass of water. " +
      "You stop what you're doing and pray while the sky is still orange. " +
      "For a few minutes nobody in the house is rushing anywhere."
  },
  {
    key: "isha",
    sources: [
      { label: "Wikipedia, “Salah times”", url: "https://en.wikipedia.org/wiki/Salah_times" },
      { label: "AlAdhan, Prayer Times API", url: "https://aladhan.com/prayer-times-api" }
    ],
    arabic: "العشاء",
    meaning: "Arabic for “night”",
    when: "Nightfall to dawn",
    units: "4 rakat (units of prayer)",
    about: "Isha is the last prayer of the day and usually the calmest. In summer it can start after 10 p.m., so it often comes right before bed. After it, the cycle starts again with Fajr the next morning.",
    name: "Isha",
    period: "Night",
    t: 0.96,
    reflection:
      "The house gets quiet after Isha. " +
      "You pray the last prayer of the day, then put the day down and go to sleep. " +
      "The next morning starts with Fajr, before the sun comes up."
  }
];

// shared sources
const GENERAL_SOURCES = [
  { label: "Britannica, “Salat”", url: "https://www.britannica.com/topic/salat" },
  { label: "SeekersGuidance, “What Is the Number of Cycles for the Obligatory Prayers?”", url: "https://seekersguidance.org/answers/hanafi-fiqh/number-cycle-obligatory-prayers/" }
];

function getPrayer(key) {
  return PRAYERS.find(function (p) { return p.key === key; });
}

// sun curve
const SUN_HEIGHTS = [
  0.86, 0.762, 0.664, 0.584, 0.513, 0.438, 0.364, 0.296, 0.237, 0.191,
  0.16,
  0.167, 0.215, 0.287, 0.36, 0.437, 0.532, 0.642, 0.811, 0.94, 1
];

const MOON_POSITION = { x: 0.8, y: 0.25 };

// elements

const body = document.body;
const scene = document.getElementById("scene");
const hillsSvg = document.querySelector(".hills");
const sun = document.getElementById("sun");
const moon = document.getElementById("moon");
const starsSvg = document.getElementById("stars");
const titleBox = document.querySelector(".title");
const nameEl = document.getElementById("prayer-name");
const periodEl = document.getElementById("prayer-period");
const placeNameEl = document.getElementById("place-name");
const placeDateEl = document.getElementById("place-date");
const skyHelp = document.getElementById("sky-help");
const announcement = document.getElementById("announcement");
const timesPanel = document.getElementById("times");
const timesButton = document.getElementById("times-button");
const siteInfo = document.getElementById("site-info");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const reflectionEl = document.getElementById("reflection");
const reflectionTitleEl = document.getElementById("reflection-title");
const reflectionTextEl = document.getElementById("reflection-text");
const reflectionClose = document.getElementById("reflection-close");
const listEl = document.getElementById("prayer-list");
const learnButton = document.getElementById("learn");
const aboutEl = document.getElementById("about");
const aboutArabicEl = document.getElementById("about-arabic");
const aboutNameEl = document.getElementById("about-name");
const aboutMeaningEl = document.getElementById("about-meaning");
const aboutWhenEl = document.getElementById("about-when");
const aboutUnitsEl = document.getElementById("about-units");
const aboutTextEl = document.getElementById("about-text");
const aboutSourcesEl = document.getElementById("about-sources");
const introEl = document.getElementById("intro");
const introPlaceEl = document.getElementById("intro-place");
const introClose = document.getElementById("intro-close");
const aboutSiteButton = document.getElementById("about-site");
const sourceEl = document.getElementById("source");
const todayButton = document.getElementById("today-button");

// state

let times = ILLUSTRATIVE_TIMES;
let timezone = "America/Toronto";
let loadedDate = "";
let viewDate = null;
let selectedKey = null;
let followingNow = true;
let now = { key: "asr", active: true };
let sunT = 0.7;
let moveFrame = null;
let moonOffset = 0;

// time

function getLocalParts(zone = timezone) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  });

  const parts = {};
  formatter.formatToParts(new Date()).forEach(function (part) {
    parts[part.type] = part.value;
  });

  return {
    dateForApi: parts.day + "-" + parts.month + "-" + parts.year,
    minutes: Number(parts.hour) * 60 + Number(parts.minute)
  };
}

function todayDate() {
  return getLocalParts().dateForApi;
}

function shownDate() {
  return viewDate || loadedDate || todayDate();
}

function addDays(dateText, days) {
  const [day, month, year] = dateText.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return date.toISOString().slice(0, 10).split("-").reverse().join("-");
}

const narrowScreen = window.matchMedia("(max-width: 700px)");

function dateLabelFor(dateText, short) {
  const [day, month, year] = dateText.split("-").map(Number);
  const length = short ? "short" : "long";
  const options = { timeZone: "UTC", weekday: length, month: length, day: "numeric" };
  if (dateText.slice(-4) !== todayDate().slice(-4)) options.year = "numeric";
  return new Intl.DateTimeFormat("en-CA", options).format(new Date(Date.UTC(year, month - 1, day)));
}

function toMinutes(timeText) {
  const parts = timeText.split(":");
  return Number(parts[0]) * 60 + Number(parts[1]);
}

function formatTime(timeText) {
  const total = toMinutes(timeText);
  const hours = Math.floor(total / 60);
  const minutes = String(total % 60).padStart(2, "0");
  const suffix = hours < 12 ? "AM" : "PM";
  const hours12 = hours % 12 === 0 ? 12 : hours % 12;
  return hours12 + ":" + minutes + " " + suffix;
}

// current prayer
function findCurrentPrayer(minutes) {
  const fajr = toMinutes(times.Fajr);
  const sunrise = toMinutes(times.Sunrise);
  const dhuhr = toMinutes(times.Dhuhr);
  const asr = toMinutes(times.Asr);
  const maghrib = toMinutes(times.Maghrib);
  const isha = toMinutes(times.Isha);

  // before dawn
  const lateIsha = isha < maghrib;
  if (minutes < fajr) {
    if (lateIsha && minutes < isha) return { key: "maghrib", active: true, next: "isha" };
    return { key: "isha", active: true, next: "fajr" };
  }
  if (minutes < sunrise) return { key: "fajr", active: true };
  if (minutes < dhuhr) return { key: "dhuhr", active: false };
  if (minutes < asr) return { key: "dhuhr", active: true };
  if (minutes < maghrib) return { key: "asr", active: true };
  if (lateIsha || minutes < isha) return { key: "maghrib", active: true };
  return { key: "isha", active: true };
}

// api

let latestRequest = 0;
const loadedDays = {};  // cache
const readyDays = {};

function dayUrl(date) {
  const where = place.latitude !== null
    ? "timings/" + date + "?latitude=" + place.latitude + "&longitude=" + place.longitude
    : "timingsByCity/" + date + "?city=" + place.city + "&country=" + place.country;
  return "https://api.aladhan.com/v1/" + where + "&method=" + METHOD + "&school=" + SCHOOL;
}

function fetchDay(date) {
  const url = dayUrl(date);
  if (!loadedDays[url]) {
    loadedDays[url] = requestDay(url, date).then(function (data) {
      readyDays[url] = data;
      return data;
    }, function (error) {
      delete loadedDays[url];
      throw error;
    });
  }
  return loadedDays[url];
}

// preload
function loadNeighbours(day) {
  const request = latestRequest;
  setTimeout(function () {
    if (request !== latestRequest) return;
    [-1, 1].forEach(function (days) {
      fetchDay(addDays(day, days)).catch(function () {});
    });
  }, 300);
}

async function requestDay(url, date) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("The API answered with status " + response.status);
  const json = await response.json();
  if (!json.data.meta.timezone) throw new Error("Missing time zone");
  const returnedDate = json.data.date?.gregorian?.date;
  if (returnedDate && returnedDate !== date) throw new Error("Wrong timetable date");
  const timings = json.data.timings;
  for (const key of Object.keys(ILLUSTRATIVE_TIMES)) {
    if (typeof timings[key] !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(timings[key])) {
      throw new Error("Invalid " + key + " time");
    }
  }

  // sanity check
  const { Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha } = timings;
  const dayInOrder = Fajr < Sunrise && Sunrise < Dhuhr && Dhuhr < Asr && Asr < Maghrib;
  const ishaAtNight = Isha > Maghrib || Isha < Fajr;
  if (!dayInOrder || !ishaAtNight) throw new Error("Prayer times are out of order");
  return json.data;
}

async function loadTimesAndShow(wait = 0) {
  const request = ++latestRequest;
  let day = viewDate || todayDate();

  // cached
  const ready = readyDays[dayUrl(day)];
  if (ready && (viewDate || getLocalParts(ready.meta.timezone).dateForApi === day)) {
    showTimes(ready, day);
    return;
  }

  sourceEl.textContent = viewDate ? "Fetching times…" : "Fetching today’s times…";
  sourceEl.classList.remove("is-error");
  listEl.hidden = true;
  times = ILLUSTRATIVE_TIMES;
  loadedDate = "";
  updateTimeLabels();

  if (wait) {
    await new Promise(function (resolve) { setTimeout(resolve, wait); });
    if (request !== latestRequest) return;
  }

  try {
    let data = await fetchDay(day);
    if (request !== latestRequest) return; // stale

    // date check
    const localDate = getLocalParts(data.meta.timezone).dateForApi;
    if (!viewDate && localDate !== day) {
      day = localDate;
      data = await fetchDay(day);
      if (request !== latestRequest) return;
      if (getLocalParts(data.meta.timezone).dateForApi !== day) {
        throw new Error("Could not confirm the local date");
      }
    }
    showTimes(data, day);
  } catch (error) {
    if (request !== latestRequest) return;
    console.warn("Live prayer times are unavailable:", error);
    loadedDate = "";
    times = ILLUSTRATIVE_TIMES;
    sourceEl.textContent = "Live times unavailable · sample times only";
    sourceEl.classList.add("is-error");
    showPage();
  }
}

function showTimes(data, day) {
  times = data.timings;
  timezone = data.meta.timezone;
  loadedDate = day;
  sourceEl.textContent = "";
  sourceEl.classList.remove("is-error");
  showPage();
  loadNeighbours(day);
}

function showPage() {
  listEl.hidden = false;
  updateDateLabel();
  refreshNow();
  scheduleNextMinute();
}

// drawing

function buildNav() {
  PRAYERS.forEach(function (prayer) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "prayer-button";
    button.dataset.key = prayer.key;
    button.innerHTML =
      '<span class="nav-name">' + prayer.name + "</span>" +
      '<span class="nav-now"></span>' +
      '<span class="nav-time"></span>';

    button.addEventListener("click", function () {
      timesPanel.close();
      selectPrayer(prayer.key, true);
      sun.focus({ preventScroll: true });
    });

    item.appendChild(button);
    listEl.appendChild(item);
  });
}

function buildStars() {
  const count = window.innerWidth < 700 ? 28 : 55;
  let markup = "";
  for (let i = 0; i < count; i++) {
    const x = (Math.random() * 100).toFixed(2);
    const y = (Math.random() * 100).toFixed(2);
    const r = (Math.random() * 1.1 + 0.4).toFixed(2);
    const delay = (Math.random() * 4).toFixed(2);
    markup +=
      '<circle cx="' + x + '%" cy="' + y + '%" r="' + r + '" ' +
      'style="animation-delay:-' + delay + 's"></circle>';
  }
  starsSvg.innerHTML = markup;
}

function morningLabel(day) {
  return "Fajr at " + formatTime(day.Fajr) + " · Sunrise at " + formatTime(day.Sunrise);
}

async function updateReadingTimes() {
  const label = document.getElementById(aboutEl.open ? "about-times" : "reflection-times");
  label.hidden = true;
  if (times === ILLUSTRATIVE_TIMES || (selectedKey !== "fajr" && selectedKey !== "isha")) return;

  // before dawn
  if (selectedKey === "fajr" || (!viewDate && getLocalParts().minutes < toMinutes(times.Fajr))) {
    label.textContent = morningLabel(times);
  } else {
    const request = latestRequest;
    try {
      const nextDay = await fetchDay(addDays(loadedDate, 1));
      if (request !== latestRequest || selectedKey !== "isha") return;
      label.textContent = (viewDate ? "Next morning’s " : "Tomorrow’s ") + morningLabel(nextDay.timings);
    } catch (error) {
      return;
    }
  }
  label.hidden = false;
}

function updateTimeLabels() {
  const markedKey = now.next || now.key;
  const marker = now.next || !now.active ? "Next" : "Now";
  document.querySelectorAll(".prayer-button").forEach(function (button) {
    const prayer = getPrayer(button.dataset.key);
    const marked = !viewDate && times !== ILLUSTRATIVE_TIMES && prayer.key === markedKey;

    let value = formatTime(times[prayer.name]);
    if (prayer.key === "fajr") value += "\nSunrise " + formatTime(times.Sunrise);
    button.querySelector(".nav-time").textContent = value;
    button.querySelector(".nav-now").textContent = marked ? marker : "";
  });

  document.getElementById("times-status").textContent = sourceEl.textContent;
  document.getElementById("times-source").hidden = times === ILLUSTRATIVE_TIMES;
  document.getElementById("site-fajr").textContent = times === ILLUSTRATIVE_TIMES
    ? "Fajr lasts from dawn until sunrise."
    : "Fajr lasts from dawn (" + formatTime(times.Fajr) + ") until sunrise (" + formatTime(times.Sunrise) + ").";
  if (aboutEl.open || !reflectionEl.hidden) updateReadingTimes();
  updateStatusLine();
}

function updateStatusLine() {
  const prayer = getPrayer(selectedKey);
  if (!prayer) return;

  // loading
  if (times === ILLUSTRATIVE_TIMES && !sourceEl.classList.contains("is-error")) {
    periodEl.textContent = prayer.period;
    return;
  }
  // today only
  const isNow = !viewDate && times !== ILLUSTRATIVE_TIMES && prayer.key === now.key;
  if (isNow && now.next) {
    const next = getPrayer(now.next);
    const nextTime = next.key === "fajr" ? morningLabel(times) : next.name + " at " + formatTime(times[next.name]);
    periodEl.textContent = prayer.period + " · Now · " + nextTime;
    return;
  }
  let line = prayer.period + " · " + formatTime(times[prayer.name]);
  if (isNow) line += now.active ? " · Now" : " · Next";
  if (prayer.key === "fajr") line += " · Sunrise at " + formatTime(times.Sunrise);
  periodEl.textContent = line;
}

function updateDateLabel() {
  placeNameEl.textContent = placeLabel();
  const dateLabel = dateLabelFor(shownDate());
  // nbsp
  placeDateEl.textContent = dateLabelFor(shownDate(), narrowScreen.matches).replace(/ (\d+)/, "\u00A0$1");
  const dateText = document.createElement("span");
  dateText.className = "nowrap";
  dateText.textContent = dateLabel;
  document.getElementById("times-place").replaceChildren(placeLabel() + " · ", dateText);

  todayButton.hidden = !viewDate;
  const timesTitle = viewDate ? "Prayer times" : "Today’s times";
  timesButton.textContent = timesTitle;
  document.getElementById("times-title").textContent = timesTitle;
}

// days

function showDay(date) {
  if (date === shownDate()) return;
  viewDate = date === todayDate() ? null : date;
  followingNow = !viewDate && selectedKey === now.key;
  updateDateLabel();
  announcement.textContent = "Showing " + dateLabelFor(date);
  loadTimesAndShow(300);
}

function changeDay(days) {
  showDay(addDays(shownDate(), days));
}

narrowScreen.addEventListener("change", updateDateLabel);
document.getElementById("previous-day").addEventListener("click", function () { changeDay(-1); });
document.getElementById("next-day").addEventListener("click", function () { changeDay(1); });

todayButton.addEventListener("click", function () {
  showDay(todayDate());
  followingNow = true;
  followCurrentPrayer();
  sun.focus({ preventScroll: true });
});

// scenes

function selectPrayer(key, moveSun) {
  // finish night
  if (moveSun && moon.classList.contains("rising")) settleNight();
  followingNow = !viewDate && key === now.key;
  const prayer = getPrayer(key);
  if (key !== selectedKey) {
    selectedKey = key;
    body.dataset.prayer = key;
    moon.classList.toggle("setting", key !== "isha");
    if (key !== "isha") moon.classList.remove("rising");
    nameEl.textContent = prayer.name;
    learnButton.textContent = "What is " + prayer.name + "?";
    updateStatusLine();
    updateHint();
    titleBox.classList.remove("is-changing");
    if (moveSun && !reducedMotion.matches) {
      void titleBox.offsetWidth;
      titleBox.classList.add("is-changing");
    }

    document.querySelectorAll(".prayer-button").forEach(function (button) {
      button.setAttribute("aria-current", button.dataset.key === key ? "true" : "false");
    });

    sun.setAttribute("aria-valuenow", PRAYERS.indexOf(prayer) + 1);
    sun.setAttribute("aria-valuetext", prayer.name);
  }

  if (moveSun) {
    moonOffset = 0;
    moveSunTo(prayer.t);
  }
}

// movement

function sunHeightAt(t) {
  const position = t * (SUN_HEIGHTS.length - 1);
  const left = Math.floor(position);
  if (left >= SUN_HEIGHTS.length - 1) return SUN_HEIGHTS[SUN_HEIGHTS.length - 1];
  const fraction = position - left;
  return SUN_HEIGHTS[left] + fraction * (SUN_HEIGHTS[left + 1] - SUN_HEIGHTS[left]);
}

// tall phones
function fitToHills(y) {
  const hillShare = hillsSvg.clientHeight / scene.clientHeight;
  const skyShare = 1 - hillShare;

  if (y <= 0.52) return (y / 0.52) * skyShare;
  return skyShare + ((y - 0.52) / 0.48) * hillShare;
}

function placeOrbs(t) {
  sunT = t;
  sun.style.setProperty("--x", t);
  sun.style.setProperty("--y", fitToHills(sunHeightAt(t)));

  // glow
  const light = Math.min((t - SUN_RISES_AT) / 0.24, (0.87 - t) / 0.09);
  scene.style.setProperty("--light", Math.min(1, Math.max(0, light)));
  const shadow = Math.max(0, Math.min(1, (t - 0.58) / 0.24));
  hillsSvg.style.setProperty("--length", 0.3 + 2.8 * shadow);

  // moon drift
  if (selectedKey !== "isha" || moon.classList.contains("rising")) return;
  const moonT = t + moonOffset;
  moon.style.setProperty("--x", MOON_POSITION.x + (moonT - 0.96) * 0.6);
  moon.style.setProperty("--y", MOON_POSITION.y);
}

window.addEventListener("resize", function () {
  placeOrbs(sunT);
});

// easing
function easeInOut(x) {
  if (x < 0.5) return 4 * x ** 3;
  return 1 - 4 * (1 - x) ** 3;
}

function moveSunTo(targetT, then) {
  cancelAnimationFrame(moveFrame);

  const startT = sunT;
  const startTime = performance.now();
  if (reducedMotion.matches || startT === targetT) {
    placeOrbs(targetT);
    if (then) then();
    return;
  }

  function step(time) {
    const progress = Math.max(0, Math.min((time - startTime) / MOVE_TIME, 1));
    placeOrbs(startT + (targetT - startT) * easeInOut(progress));
    if (progress < 1) moveFrame = requestAnimationFrame(step);
    else if (then) then();
  }

  moveFrame = requestAnimationFrame(step);
}

// horizon
const SUN_SETS_AT = 0.86;
const SUN_RISES_AT = 0.06;

function settleNight() {
  moon.classList.remove("rising");
  placeOrbs(getPrayer("isha").t);
}

function prayerAt(t) {
  if (t < 0.3) return "fajr";
  if (t < 0.6) return "dhuhr";
  if (t < 0.78) return "asr";
  if (t < SUN_SETS_AT) return "maghrib";
  return "isha";
}

// dragging

let drag = null;

function startDrag(event) {
  if (drag || pull || event.button !== 0 || !reflectionEl.hidden) return;
  cancelAnimationFrame(moveFrame);
  if (moon.classList.contains("rising")) settleNight();
  event.preventDefault();
  sun.focus({ preventScroll: true });
  event.currentTarget.setPointerCapture(event.pointerId);
  scene.classList.add("dragging");
  watchForQuiet();
  drag = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    dawn: selectedKey === "fajr",
    startT: sunT,
    startDate: shownDate(),
    onMoon: event.currentTarget === moon
  };
}

function moveDrag(event) {
  if (!drag || event.pointerId !== drag.pointerId) return;

  if (event.buttons === 0) {
    endDrag(event);
    return;
  }

  const width = scene.clientWidth;
  let t = drag.startT + (event.clientX - drag.startX) / width;
  // dawn lift
  if (drag.dawn && event.clientX >= drag.startX - 8) {
    const lift = Math.max(0, (drag.startY - event.clientY) / scene.clientHeight);
    t = Math.max(t, drag.startT + Math.min(0.15, lift));
  }
  watchForQuiet();
  const ishaT = getPrayer("isha").t;
  moonOffset = 0;

  if (drag.onMoon) {
    // next day
    let nextDay = 0;
    if (t > 1) {
      t = t - 1;
      nextDay = 1;
    }
    showDay(addDays(drag.startDate, nextDay));
    t = Math.min(Math.max(t, 0.04), 1);
  } else if (t <= SUN_RISES_AT) {
    // previous day
    t = Math.max(t, 0.04);
    moonOffset = ishaT - t;
    showDay(addDays(drag.startDate, -1));
    selectPrayer("isha", false);
    placeOrbs(t);
    return;
  } else {
    t = Math.min(t, ishaT);
    showDay(drag.startDate);
  }

  selectPrayer(prayerAt(t), false);
  placeOrbs(t);
}

function endDrag(event) {
  if (!drag || event.pointerId !== drag.pointerId) return;
  drag = null;
  clearTimeout(quietTimer);
  scene.classList.remove("dragging", "quiet");
  const prayer = getPrayer(selectedKey);

  if (selectedKey === "isha" && sunT < 0.5) {
    moonOffset = 0;
    placeOrbs(prayer.t);
    return;
  }

  moveSunTo(prayer.t);
}

[sun, moon].forEach(function (orb) {
  orb.addEventListener("pointerdown", startDrag);
});

window.addEventListener("pointermove", moveDrag);
window.addEventListener("pointerup", endDrag);
window.addEventListener("pointercancel", endDrag);

// keyboard
document.addEventListener("keydown", function (event) {
  if (event.target !== sun && event.target !== body) return;
  if (drag || pull || !reflectionEl.hidden || document.querySelector("dialog[open]")) return;
  if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
  if (event.key === "ArrowUp" || event.key === "Enter") {
    event.preventDefault();
    if (!event.repeat) openReflection();
    return;
  }
  const index = PRAYERS.indexOf(getPrayer(selectedKey));
  const forward = event.key === "ArrowRight";
  const back = event.key === "ArrowLeft";
  let next = index;

  if (forward) next = index + 1;
  else if (back) next = index - 1;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = PRAYERS.length - 1;
  else return;

  event.preventDefault();
  sun.focus({ preventScroll: true });

  // next day
  if (next === PRAYERS.length) {
    changeDay(1);
    selectPrayer("fajr", false);
    placeOrbs(SUN_RISES_AT);
    moveSunTo(getPrayer("fajr").t);
    return;
  }
  // previous day
  if (next === -1) {
    changeDay(-1);
    moonOffset = 0;
    moon.style.setProperty("--x", MOON_POSITION.x);
    moon.style.setProperty("--y", MOON_POSITION.y);
    moon.classList.add("rising");
    selectPrayer("isha", false);
    moveSunTo(SUN_RISES_AT, settleNight);
    return;
  }
  selectPrayer(PRAYERS[next].key, true);
});

// reflections

let quietTimer;

// quiet mode
function watchForQuiet() {
  scene.classList.remove("quiet");
  clearTimeout(quietTimer);
  quietTimer = setTimeout(function () {
    scene.classList.add("quiet");
  }, 800);
}

const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)");

function updateHint() {
  const orb = selectedKey === "isha" ? "moon" : "sun";
  let move = "Drag the " + orb + " right to go forward or left to go back.";
  let reflect = " Drag up on the hills to reflect.";
  if (hasMouse.matches) {
    move = "Drag the " + orb + " or press ← → to move through the day.";
    reflect = " Drag up on the hills or press ↑ to reflect.";
  }
  skyHelp.textContent = move + reflect;
  document.getElementById("intro-hint").textContent = move;
}
hasMouse.addEventListener("change", updateHint);

// pull up
let pull = null;
function startPull(event) {
  if (event.button !== 0 || drag || pull || !reflectionEl.hidden) return;
  pull = { id: event.pointerId, x: event.clientX, y: event.clientY };
  event.target.setPointerCapture(event.pointerId);
}

function finishPull(event) {
  if (!pull || pull.id !== event.pointerId) return;
  const up = pull.y - event.clientY;
  const sideways = Math.abs(event.clientX - pull.x);
  pull = null;
  if (up >= 24 && up > sideways) openReflection();
}

function cancelPull(event) {
  if (pull && pull.id === event.pointerId) pull = null;
}

[hillsSvg, skyHelp, learnButton].forEach(function (area) {
  area.addEventListener("pointerdown", startPull);
  area.addEventListener("pointerup", finishPull);
  area.addEventListener("pointercancel", cancelPull);
  area.addEventListener("lostpointercapture", cancelPull);
});

function openReflection() {
  if (drag || document.hidden || document.querySelector("dialog[open]")) return;
  const prayer = getPrayer(selectedKey);
  reflectionTitleEl.textContent = "A reflection for " + prayer.name;
  reflectionTextEl.textContent = prayer.reflection;
  reflectionEl.hidden = false;
  updateReadingTimes();
  reflectionEl.firstElementChild.scrollTop = 0;
  scene.classList.add("reflecting");
  sun.inert = true;
  document.querySelector(".topbar").inert = true;
  document.querySelector(".controls").inert = true;
  announcement.textContent = reflectionTitleEl.textContent + ". " + prayer.reflection;
  reflectionEl.focus({ preventScroll: true });
}

function closeReflection() {
  if (reflectionEl.hidden) return;
  reflectionEl.hidden = true;
  scene.classList.remove("reflecting");
  sun.inert = false;
  document.querySelector(".topbar").inert = false;
  document.querySelector(".controls").inert = false;
  announcement.textContent = "";
  followCurrentPrayer();
  sun.focus({ preventScroll: true });
}

reflectionClose.addEventListener("click", closeReflection);
reflectionEl.addEventListener("click", function (event) {
  if (event.target === reflectionEl) closeReflection();
});

// focus cues
document.addEventListener("pointerdown", function () {
  body.classList.remove("keyboard");
});
document.addEventListener("keydown", function (event) {
  if (["Tab", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) {
    body.classList.add("keyboard");
  }
  if (reflectionEl.hidden) return;
  if (event.key === "Escape") closeReflection();

  // scrolling
  if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    event.preventDefault();
    const box = reflectionEl.firstElementChild;
    const atEnd = box.scrollTop + box.clientHeight >= box.scrollHeight - 1;
    if (event.key === "ArrowDown" && atEnd) {
      if (!event.repeat) closeReflection();
    } else {
      box.scrollBy({ top: event.key === "ArrowDown" ? 40 : -40 });
    }
  }
});

// about panel

function fillAbout(prayer) {
  aboutArabicEl.textContent = prayer.arabic;
  aboutNameEl.textContent = prayer.name;
  aboutMeaningEl.textContent = prayer.meaning;
  aboutWhenEl.textContent = prayer.when;
  aboutUnitsEl.textContent = prayer.units;
  aboutTextEl.textContent = prayer.about;
  showSources(prayer.sources.concat(GENERAL_SOURCES));
}

learnButton.addEventListener("click", function () {
  if (!reflectionEl.hidden) return;
  fillAbout(getPrayer(selectedKey));
  aboutEl.showModal();
  updateReadingTimes();
  aboutEl.scrollTop = 0;
});

function showSources(sources) {
  aboutSourcesEl.innerHTML = "";
  aboutSourcesEl.parentElement.open = false;
  sources.forEach(function (source) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = source.url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = source.label;
    item.appendChild(link);
    aboutSourcesEl.appendChild(item);
  });
}

// panels

timesButton.addEventListener("click", function () {
  timesPanel.showModal();
  if (!listEl.hidden) timesPanel.querySelector('[aria-current="true"]').focus();
});

aboutEl.addEventListener("close", followCurrentPrayer);

aboutSiteButton.addEventListener("click", function () {
  siteInfo.showModal();
  siteInfo.scrollTop = 0;
});

[timesPanel, siteInfo, aboutEl].forEach(function (panel) {
  panel.querySelector(".return").addEventListener("click", function () { panel.close(); });
  panel.addEventListener("click", function (event) {
    if (event.target === panel) panel.close();
  });
  // down key
  panel.addEventListener("keydown", function (event) {
    const atEnd = panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 1;
    if (event.key === "ArrowDown" && atEnd) {
      event.preventDefault();
      if (!event.repeat) panel.close();
    }
  });
});

function openIntro() {
  introPlaceEl.textContent = place.latitude !== null || hasDeclinedLocation()
    ? "Showing times for " + placeLabel() + "."
    : "Begin with Toronto times. You can allow location access for local times.";
  introEl.showModal();
}

// intro fade
const INTRO_FADE = 700; // ms

function leaveIntro(thenAskForLocation) {
  if (introEl.classList.contains("leaving")) return;
  introEl.classList.add("leaving");
  setTimeout(function () {
    introEl.classList.remove("leaving");
    introEl.close();
    if (thenAskForLocation && place.latitude === null && !hasDeclinedLocation()) askForLocation();
  }, reducedMotion.matches ? 0 : INTRO_FADE);
}

introClose.addEventListener("click", function () {
  leaveIntro(true);
});

// space key
introEl.addEventListener("keydown", function (event) {
  if (event.key === " " && event.target !== introClose && !event.repeat) {
    event.preventDefault();
    introClose.click();
  }
});

// escape key
introEl.addEventListener("cancel", function (event) {
  event.preventDefault();
  leaveIntro(false);
});

introEl.addEventListener("close", function () {
  sun.focus({ preventScroll: true });
});

// location

const SAVED_LOCATION_KEY = "five-prayers-location";

function loadSavedLocation() {
  try {
    return JSON.parse(localStorage.getItem(SAVED_LOCATION_KEY));
  } catch (error) {
    return null;
  }
}

function saveLocation() {
  try {
    localStorage.setItem(SAVED_LOCATION_KEY, JSON.stringify({
      latitude: place.latitude,
      longitude: place.longitude,
      label: place.label
    }));
  } catch (error) {
    // blocked
  }
}

const DECLINED_KEY = "five-prayers-location-declined";

function hasDeclinedLocation() {
  try {
    return localStorage.getItem(DECLINED_KEY) === "yes";
  } catch (error) {
    return false;
  }
}

function rememberDecline() {
  try {
    localStorage.setItem(DECLINED_KEY, "yes");
  } catch (error) {
    // blocked
  }
}

function getPosition() {
  return new Promise(function (resolve, reject) {
    if (!navigator.geolocation) {
      reject(new Error("This browser can't share a location"));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      timeout: 10000,
      maximumAge: 60 * 60 * 1000 // 1 hour
    });
  });
}

// city name
async function nameForCoordinates(latitude, longitude) {
  try {
    const response = await fetch(
      "https://api.bigdatacloud.net/data/reverse-geocode-client" +
      "?latitude=" + latitude + "&longitude=" + longitude + "&localityLanguage=en"
    );
    if (!response.ok) throw new Error("status " + response.status);
    const data = await response.json();
    const town = data.city || data.locality;

    // short names
    let country = data.countryName;
    if (data.countryCode) {
      country = new Intl.DisplayNames(["en"], { type: "region" }).of(data.countryCode);
    }

    if (town && country) return town + ", " + country;
    return town || country || null;
  } catch (error) {
    return null;
  }
}

async function askForLocation() {
  let position;
  try {
    position = await getPosition();
  } catch (error) {
    console.info("Location not shared, showing " + place.city + ":", error.message);
    // denied
    if (error.code === 1) rememberDecline();
    return;
  }

  // ~1 km
  const latitude = Number(position.coords.latitude.toFixed(2));
  const longitude = Number(position.coords.longitude.toFixed(2));
  const label = await nameForCoordinates(latitude, longitude);

  useLocation(latitude, longitude, label);
  saveLocation();
  await loadTimesAndShow();
}

function useLocation(latitude, longitude, label) {
  place.latitude = latitude;
  place.longitude = longitude;
  place.label = label;

  timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  updateDateLabel();
}

function followCurrentPrayer() {
  if (viewDate || !followingNow || drag || !reflectionEl.hidden || aboutEl.open) return;
  if (selectedKey !== now.key) selectPrayer(now.key, true);
}

function refreshNow() {
  if (!viewDate) now = findCurrentPrayer(getLocalParts().minutes);
  updateTimeLabels();
  followCurrentPrayer();
}

// minute timer
let minuteTimer;
function scheduleNextMinute() {
  clearTimeout(minuteTimer);
  const delay = 60000 - (Date.now() % 60000);
  minuteTimer = setTimeout(checkClock, delay);
}

function checkClock() {
  if (listEl.hidden) return;
  const today = todayDate();
  if (viewDate === today) {
    viewDate = null;
    updateDateLabel();
  }
  // midnight
  if (loadedDate !== (viewDate || today)) return loadTimesAndShow();
  refreshNow();
  scheduleNextMinute();
}

document.addEventListener("visibilitychange", function () {
  if (!document.hidden) checkClock();
});

async function start() {
  const saved = loadSavedLocation();
  if (saved) useLocation(saved.latitude, saved.longitude, saved.label);

  buildNav();
  buildStars();
  updateDateLabel();

  // first scene
  now = findCurrentPrayer(getLocalParts().minutes);
  selectPrayer(now.key, false);
  placeOrbs(getPrayer(now.key).t);
  openIntro();
  void body.offsetWidth;
  body.classList.remove("is-starting");

  await loadTimesAndShow();

  // retry name
  if (saved && !saved.label) {
    place.label = await nameForCoordinates(place.latitude, place.longitude);
    updateDateLabel();
    saveLocation();
  }
}

start();
