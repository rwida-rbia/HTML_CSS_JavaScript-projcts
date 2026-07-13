let monthEl = document.querySelector(".month");
let yearEl = document.querySelector(".year");
let daysContainer = document.querySelector(".day");
let datesContainer = document.querySelector(".dates");

let time = new Date();

const months = [
  "January","February","March","April",
  "May","June","July","August",
  "September","October","November","December"
];

const days = [
  "Sunday","Monday","Tuesday",
  "Wednesday","Thursday","Friday","Saturday"
];

monthEl.textContent = months[time.getMonth()];

yearEl.textContent =
  days[time.getDay()] + " " +
  time.getDate() + " " +
  months[time.getMonth()] + " " +
  time.getFullYear();

daysContainer.innerHTML = "";

days.forEach(day => {
    let h3 = document.createElement("h3");
    h3.textContent = day.slice(0, 3);
    daysContainer.appendChild(h3);
});

datesContainer.innerHTML = "";

let yearNow = time.getFullYear();
let monthNow = time.getMonth();
let today = time.getDate();

let daysInMonth = new Date(yearNow, monthNow + 1, 0).getDate();

let firstDayIndex = new Date(yearNow, monthNow, 1).getDay();

for (let i = 0; i < firstDayIndex; i++) {
    let empty = document.createElement("span");
    datesContainer.appendChild(empty);
}

for (let i = 1; i <= daysInMonth; i++) {
    let span = document.createElement("span");
    span.textContent = i;

    if (i === today) {
        span.classList.add("active");
    }

    datesContainer.appendChild(span);
}