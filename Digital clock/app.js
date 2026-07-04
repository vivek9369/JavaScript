let hrs = document.querySelector("#hrs");
let mins = document.querySelector("#mins");
let sec = document.querySelector("#sec");
let day = document.querySelector("#day");
let date = document.querySelector("#dat");
let month = document.querySelector("#mon");
let year = document.querySelector("#year");
let amPm = document.querySelector("#am-pm");

function updateClock() {
    let now = new Date();

    // Time
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    let period = h >= 12 ? "PM" : "AM";

    h = h % 12;
    h = h ? h : 12; // 0 becomes 12

    hrs.innerText = String(h).padStart(2, "0");
    mins.innerText = String(m).padStart(2, "0");
    sec.innerText = String(s).padStart(2, "0");
    amPm.innerText = period;

    // Date
    let days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];

    let months = [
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
        "December"
    ];

    day.innerText = days[now.getDay()];
    date.innerText = String(now.getDate()).padStart(2, "0");
    month.innerText = months[now.getMonth()];
    year.innerText = now.getFullYear();
}

// Run immediately
updateClock();

// Update every second
setInterval(updateClock, 1000);