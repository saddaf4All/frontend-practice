const GREG_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const HIJRI_MONTHS = [
  "Muharram",
  "Safar",
  "Rabi al-Awwal",
  "Rabi al-Thani",
  "Jumada al-Awwal",
  "Jumada al-Thani",
  "Rajab",
  "Sha'ban",
  "Ramadan",
  "Shawwal",
  "Dhu al-Qidah",
  "Dhu al-Hijjah",
];

function gregorianToJD(year, month, day) {
  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  return (
    Math.floor(365.25 * (year + 4716)) +
    Math.floor(30.6001 * (month + 1)) +
    day +
    B -
    1524.5
  );
}

function jdToIslamic(jd) {
  let days = Math.floor(jd + 0.5) - 1948440 + 10632;
  const n = Math.floor((days - 1) / 10631);
  days = days - 10631 * n + 354;
  let j =
    Math.floor((10985 - days) / 5316) * Math.floor((50 * days) / 17719) +
    Math.floor(days / 5670) * Math.floor((43 * days) / 15238);
  days =
    days -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16);
  const month = Math.floor((24 * days) / 709);
  const day = days - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  return { year, month: month - 1, day };
}

function getDayColor(year, monthIndex, day) {
  const date = new Date(year, monthIndex, day);
  if (date.getDay() === 5) return "#dbeafe"; // جمعہ

  const hij = jdToIslamic(gregorianToJD(year, monthIndex + 1, day));
  if (hij.month === 8) return "#fde68a"; // رمضان
  if (hij.month === 9 && hij.day <= 2) return "#a7f3d0"; // عید

  return "#f8fafc"; // normal day
}

function buildMonth(year, monthIndex) {
  const container = document.createElement("div");
  container.className = "month-card";

  const header = document.createElement("div");
  header.className = "month-header";
  header.textContent = `${GREG_MONTHS[monthIndex]} ${year}`;
  container.appendChild(header);

  const grid = document.createElement("div");
  grid.className = "days-grid";

  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++)
    grid.appendChild(document.createElement("div"));

  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement("div");
    cell.className = "day-box";
    cell.style.backgroundColor = getDayColor(year, monthIndex, d);
    const hij = jdToIslamic(gregorianToJD(year, monthIndex + 1, d));
    cell.innerHTML = `<div>${d}</div><div class="hijri">${hij.day} ${
      HIJRI_MONTHS[hij.month]
    } ${hij.year} AH</div>`;
    grid.appendChild(cell);
  }

  container.appendChild(grid);
  return container;
}

function renderYear(year) {
  const root = document.getElementById("calendarRoot");
  root.innerHTML = "";
  for (let m = 0; m < 12; m++) root.appendChild(buildMonth(year, m));
  document.getElementById("yearLabel").textContent = year;
}

let currentYear = 2026;
document.getElementById("prevYear").addEventListener("click", () => {
  currentYear--;
  renderYear(currentYear);
});

renderYear(currentYear);
