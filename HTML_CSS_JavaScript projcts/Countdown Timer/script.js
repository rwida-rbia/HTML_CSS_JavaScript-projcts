let hours = document.querySelector(".hours");
let seconds = document.querySelector(".seconds");
let minutes = document.querySelector(".minutes");

let start = document.getElementById("start");
let stop = document.getElementById("stop");
let reset = document.getElementById("reset");

let hour = 0;
let minute = 0;
let second = 0;

let timer = null;

start.addEventListener("click", function () {
    if (timer !== null) return;

    timer = setInterval(data, 1000);
});

function data() {
    second++;

    if (second === 60) {
        second = 0;
        minute++;

        if (minute === 60) {
            minute = 0;
            hour++;
        }
    }

    hours.textContent = String(hour).padStart(2, "0") + ":";
    minutes.textContent = String(minute).padStart(2, "0") + ":";
    seconds.textContent = String(second).padStart(2, "0");
}

stop.addEventListener("click", function () {
    clearInterval(timer);
    timer = null;
});

reset.addEventListener("click", function () {
    clearInterval(timer);
    timer = null;

    hour = 0;
    minute = 0;
    second = 0;

    hours.textContent = "00:";
    minutes.textContent = "00:";
    seconds.textContent = "00";
});