function playAdhan() {
  const audio = document.getElementById("adhanAudio");
  audio.play().catch(() => {
    alert("المتصفح يحتاج تفاعل منك لتشغيل الصوت.");
  });
}

function stopAdhan() {
  const audio = document.getElementById("adhanAudio");
  audio.pause();
  audio.currentTime = 0;
}

function cleanTime(timeString) {
  return timeString.split(" ")[0];
}

function getPrayerTimes() {
  const status = document.getElementById("locationStatus");
  status.textContent = "جارٍ تحديد الموقع...";

  if (!navigator.geolocation) {
    status.textContent = "الموقع الجغرافي غير مدعوم في هذا المتصفح.";
    return;
  }

  navigator.geolocation.getCurrentPosition(async (position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    status.textContent = "جارٍ جلب مواقيت الصلاة...";

    try {
      const response = await fetch(`https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=5`);
      const data = await response.json();

      if (data.code === 200) {
        const timings = data.data.timings;

        document.getElementById("fajr").textContent = cleanTime(timings.Fajr);
        document.getElementById("dhuhr").textContent = cleanTime(timings.Dhuhr);
        document.getElementById("asr").textContent = cleanTime(timings.Asr);
        document.getElementById("maghrib").textContent = cleanTime(timings.Maghrib);
        document.getElementById("isha").textContent = cleanTime(timings.Isha);

        status.textContent = "تم تحديث المواقيت حسب موقعك الحالي.";
      } else {
        status.textContent = "تعذر تحميل المواقيت حالياً.";
      }
    } catch (error) {
      status.textContent = "حدث خطأ أثناء جلب المواقيت. تأكد من الإنترنت.";
      console.error(error);
    }
  }, () => {
    status.textContent = "تم رفض الوصول للموقع. فعّل الموقع للحصول على المواقيت الحقيقية.";
  });
}

window.addEventListener("DOMContentLoaded", getPrayerTimes);