/* =========================
   المهام اليومية
========================= */
function getTasks() {
  return JSON.parse(localStorage.getItem("dailyTasks")) || [];
}

function saveTasks(tasks) {
  localStorage.setItem("dailyTasks", JSON.stringify(tasks));
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  if (!taskList) return;

  const tasks = getTasks();
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${task}</span>
      <button onclick="deleteTask(${index})">حذف</button>
    `;
    taskList.appendChild(li);
  });
}

function addTask() {
  const taskInput = document.getElementById("taskInput");
  if (!taskInput) return;

  const value = taskInput.value.trim();
  if (value === "") return;

  const tasks = getTasks();
  tasks.push(value);
  saveTasks(tasks);
  taskInput.value = "";
  renderTasks();
}

function deleteTask(index) {
  const tasks = getTasks();
  tasks.splice(index, 1);
  saveTasks(tasks);
  renderTasks();
}

/* =========================
   متابعة الصلوات والنقاط
========================= */
const prayerNames = ["fajr", "dhuhr", "asr", "maghrib", "isha"];

function getPrayerData() {
  return JSON.parse(localStorage.getItem("prayerData")) || {
    points: 0,
    prayers: {
      fajr: false,
      dhuhr: false,
      asr: false,
      maghrib: false,
      isha: false
    }
  };
}

function savePrayerData(data) {
  localStorage.setItem("prayerData", JSON.stringify(data));
}

function updatePrayerUI() {
  const pointsElement = document.getElementById("points");
  const checks = document.querySelectorAll(".prayer-check");
  const data = getPrayerData();

  if (pointsElement) {
    pointsElement.textContent = data.points;
  }

  checks.forEach((check) => {
    const prayer = check.dataset.prayer;
    check.checked = data.prayers[prayer] || false;
  });
}

function setupPrayerChecks() {
  const checks = document.querySelectorAll(".prayer-check");
  if (!checks.length) return;

  checks.forEach((check) => {
    check.addEventListener("change", function () {
      const prayer = this.dataset.prayer;
      const data = getPrayerData();

      if (this.checked && !data.prayers[prayer]) {
        data.prayers[prayer] = true;
        data.points += 10;
      } else if (!this.checked && data.prayers[prayer]) {
        data.prayers[prayer] = false;
        data.points -= 10;
      }

      savePrayerData(data);
      updatePrayerUI();
    });
  });
}

function resetPrayers() {
  const resetData = {
    points: 0,
    prayers: {
      fajr: false,
      dhuhr: false,
      asr: false,
      maghrib: false,
      isha: false
    }
  };

  savePrayerData(resetData);
  updatePrayerUI();
}

/* =========================
   تشغيل تلقائي
========================= */
document.addEventListener("DOMContentLoaded", function () {
  renderTasks();
  updatePrayerUI();
  setupPrayerChecks();
});
/* =========================
   المهام اليومية
========================= */
function getTasks() {
  return JSON.parse(localStorage.getItem("dailyTasks")) || [];
}

function saveTasks(tasks) {
  localStorage.setItem("dailyTasks", JSON.stringify(tasks));
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  if (!taskList) return;

  const tasks = getTasks();
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${task}</span>
      <button class="delete-btn" onclick="deleteTask(${index})">حذف</button>
    `;
    taskList.appendChild(li);
  });
}

function addTask() {
  const taskInput = document.getElementById("taskInput");
  if (!taskInput) return;

  const value = taskInput.value.trim();
  if (value === "") return;

  const tasks = getTasks();
  tasks.push(value);
  saveTasks(tasks);
  taskInput.value = "";
  renderTasks();
}

function deleteTask(index) {
  const tasks = getTasks();
  tasks.splice(index, 1);
  saveTasks(tasks);
  renderTasks();
}

/* =========================
   الصلوات والنقاط
========================= */
function getPrayerData() {
  return JSON.parse(localStorage.getItem("prayerData")) || {
    points: 0,
    prayers: {
      fajr: false,
      dhuhr: false,
      asr: false,
      maghrib: false,
      isha: false
    }
  };
}

function savePrayerData(data) {
  localStorage.setItem("prayerData", JSON.stringify(data));
}

function updatePrayerUI() {
  const pointsElement = document.getElementById("points");
  const checks = document.querySelectorAll(".prayer-check");
  const data = getPrayerData();

  if (pointsElement) {
    pointsElement.textContent = data.points;
  }

  checks.forEach((check) => {
    const prayer = check.dataset.prayer;
    check.checked = data.prayers[prayer] || false;
  });
}

function setupPrayerChecks() {
  const checks = document.querySelectorAll(".prayer-check");
  if (!checks.length) return;

  checks.forEach((check) => {
    check.addEventListener("change", function () {
      const prayer = this.dataset.prayer;
      const data = getPrayerData();

      if (this.checked && !data.prayers[prayer]) {
        data.prayers[prayer] = true;
        data.points += 10;
      } else if (!this.checked && data.prayers[prayer]) {
        data.prayers[prayer] = false;
        data.points -= 10;
      }

      savePrayerData(data);
      updatePrayerUI();
    });
  });
}

function resetPrayers() {
  const resetData = {
    points: 0,
    prayers: {
      fajr: false,
      dhuhr: false,
      asr: false,
      maghrib: false,
      isha: false
    }
  };

  savePrayerData(resetData);
  updatePrayerUI();
}

/* =========================
   مواقيت الصلاة
========================= */
let lastPlayedPrayerKey = "";

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${day}-${month}-${year}`;
}

function cleanTime(timeText) {
  return timeText.split(" ")[0];
}

async function loadPrayerTimes() {
  const cityInput = document.getElementById("cityInput");
  const countryInput = document.getElementById("countryInput");
  const prayerTimesGrid = document.getElementById("prayerTimesGrid");
  const locationText = document.getElementById("locationText");

  if (!cityInput || !countryInput || !prayerTimesGrid) return;

  const city = cityInput.value.trim() || "Al Mahallah al Kubra";
  const country = countryInput.value.trim() || "Egypt";

  locationText.textContent = `المدينة الحالية: ${city} - ${country}`;
  prayerTimesGrid.innerHTML = `<div class="time-card"><h3>جارٍ التحميل</h3><p>...</p></div>`;

  try {
    const url = `https://api.aladhan.com/v1/timingsByCity/${getTodayDateString()}?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=5`;
    const response = await fetch(url);
    const result = await response.json();

    if (!result.data || !result.data.timings) {
      prayerTimesGrid.innerHTML = `<div class="time-card"><h3>خطأ</h3><p>تعذر جلب المواقيت</p></div>`;
      return;
    }

    const timings = result.data.timings;
    const prayers = [
      { key: "Fajr", name: "الفجر", time: cleanTime(timings.Fajr) },
      { key: "Dhuhr", name: "الظهر", time: cleanTime(timings.Dhuhr) },
      { key: "Asr", name: "العصر", time: cleanTime(timings.Asr) },
      { key: "Maghrib", name: "المغرب", time: cleanTime(timings.Maghrib) },
      { key: "Isha", name: "العشاء", time: cleanTime(timings.Isha) }
    ];

    localStorage.setItem("livePrayerTimes", JSON.stringify(prayers));
    localStorage.setItem("livePrayerLocation", JSON.stringify({ city, country }));

    renderPrayerTimes(prayers);
    updateNextPrayer(prayers);
  } catch (error) {
    prayerTimesGrid.innerHTML = `<div class="time-card"><h3>خطأ</h3><p>تحقق من الإنترنت أو اسم المدينة</p></div>`;
  }
}

function renderPrayerTimes(prayers) {
  const prayerTimesGrid = document.getElementById("prayerTimesGrid");
  if (!prayerTimesGrid) return;

  prayerTimesGrid.innerHTML = prayers.map(prayer => `
    <div class="time-card">
      <h3>${prayer.name}</h3>
      <p>${prayer.time}</p>
    </div>
  `).join("");
}

function renderSavedPrayerTimes() {
  const cityInput = document.getElementById("cityInput");
  const countryInput = document.getElementById("countryInput");
  const locationText = document.getElementById("locationText");

  if (!cityInput || !countryInput || !locationText) return;

  const savedPrayers = JSON.parse(localStorage.getItem("livePrayerTimes")) || [];
  const savedLocation = JSON.parse(localStorage.getItem("livePrayerLocation")) || {
    city: "Al Mahallah al Kubra",
    country: "Egypt"
  };

  cityInput.value = savedLocation.city;
  countryInput.value = savedLocation.country;
  locationText.textContent = `المدينة الحالية: ${savedLocation.city} - ${savedLocation.country}`;

  if (savedPrayers.length) {
    renderPrayerTimes(savedPrayers);
    updateNextPrayer(savedPrayers);
  } else {
    loadPrayerTimes();
  }
}

function timeToMinutes(timeStr) {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return (hours * 60) + minutes;
}

function updateNextPrayer(prayers) {
  const nextPrayerText = document.getElementById("nextPrayerText");
  if (!nextPrayerText || !prayers.length) return;

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  let nextPrayer = null;

  for (const prayer of prayers) {
    if (timeToMinutes(prayer.time) > currentMinutes) {
      nextPrayer = prayer;
      break;
    }
  }

  if (!nextPrayer) {
    nextPrayerText.textContent = "انتهت صلوات اليوم، بارك الله فيك";
    return;
  }

  const diff = timeToMinutes(nextPrayer.time) - currentMinutes;
  const hours = Math.floor(diff / 60);
  const minutes = diff % 60;

  nextPrayerText.textContent = `الصلاة القادمة: ${nextPrayer.name} بعد ${hours} ساعة و ${minutes} دقيقة`;
}

function enableAdhanAudio() {
  localStorage.setItem("adhanAudioEnabled", "true");
  alert("تم تفعيل صوت الأذان. ضع ملف azan.mp3 بجانب الملفات واترك الصفحة مفتوحة وقت الصلاة.");
}

function testAdhan() {
  const audio = document.getElementById("adhanAudio");
  if (!audio) return;

  audio.play().catch(() => {
    alert("تعذر تشغيل الصوت. تأكد من وجود ملف azan.mp3.");
  });
}

function checkPrayerTimeAndPlayAdhan() {
  const prayers = JSON.parse(localStorage.getItem("livePrayerTimes")) || [];
  const adhanAllowed = localStorage.getItem("adhanAudioEnabled") === "true";
  const audio = document.getElementById("adhanAudio");

  if (!prayers.length || !adhanAllowed || !audio) return;

  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

  prayers.forEach(prayer => {
    const prayerKey = `${getTodayDateString()}-${prayer.key}-${prayer.time}`;

    if (prayer.time === currentTime && lastPlayedPrayerKey !== prayerKey) {
      lastPlayedPrayerKey = prayerKey;
      localStorage.setItem("lastPlayedPrayerKey", prayerKey);

      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
  });
}

/* =========================
   التسبيح
========================= */
function getTasbeehData() {
  return JSON.parse(localStorage.getItem("tasbeehData")) || {
    count: 0,
    zekr: "سبحان الله"
  };
}

function saveTasbeehData(data) {
  localStorage.setItem("tasbeehData", JSON.stringify(data));
}

function updateTasbeehUI() {
  const countEl = document.getElementById("tasbeehCount");
  const selectEl = document.getElementById("zekrSelect");
  const textEl = document.getElementById("selectedZekrText");

  if (!countEl || !selectEl || !textEl) return;

  const data = getTasbeehData();
  countEl.textContent = data.count;
  selectEl.value = data.zekr;
  textEl.textContent = `الذكر: ${data.zekr}`;
}

function increaseTasbeeh() {
  const data = getTasbeehData();
  data.count += 1;
  saveTasbeehData(data);
  updateTasbeehUI();
}

function resetTasbeeh() {
  const data = getTasbeehData();
  data.count = 0;
  saveTasbeehData(data);
  updateTasbeehUI();
}

function setupTasbeehSelect() {
  const selectEl = document.getElementById("zekrSelect");
  if (!selectEl) return;

  selectEl.addEventListener("change", function () {
    const data = getTasbeehData();
    data.zekr = this.value;
    saveTasbeehData(data);
    updateTasbeehUI();
  });
}

/* =========================
   التشغيل الأولي
========================= */
document.addEventListener("DOMContentLoaded", function () {
  renderTasks();
  updatePrayerUI();
  setupPrayerChecks();
  updateTasbeehUI();
  setupTasbeehSelect();

  lastPlayedPrayerKey = localStorage.getItem("lastPlayedPrayerKey") || "";

  renderSavedPrayerTimes();

  setInterval(() => {
    const livePrayers = JSON.parse(localStorage.getItem("livePrayerTimes")) || [];
    if (livePrayers.length) {
      updateNextPrayer(livePrayers);
      checkPrayerTimeAndPlayAdhan();
    }
  }, 30000);
});
