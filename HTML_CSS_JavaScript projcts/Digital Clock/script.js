function time() {
let today =  new Date();

let hour_today = today.getHours();
let minute_today = today.getMinutes();
let seconds_today = today.getSeconds();
let day_today = today.getDate();
let month_today = today.getMonth() + 1;
let year_today = today.getFullYear();

  document.querySelector(".hour").textContent =
        String(hour_today).padStart(2, "0");

    document.querySelector(".minute").textContent =
        String(minute_today).padStart(2, "0");
    
    document.querySelector(".Seconds").textContent =
        String(seconds_today).padStart(2, "0");

        document.querySelector(".day").textContent = day_today + " /";

    document.querySelector(".month").textContent = month_today + " /";
    
    document.querySelector(".year").textContent = year_today;
      
};

time();
setInterval(time, 1000);