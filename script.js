const darkModeBtn = document.getElementById("darkModeBtn");

// Page load hone par saved theme check karo
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    darkModeBtn.innerHTML = "☀️ Light Mode";
}

darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        darkModeBtn.innerHTML = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        darkModeBtn.innerHTML = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }

});
// Typing Animation

const text = "Hi, I'm Hassaan Ali";
const typingElement = document.getElementById("typing");

let index = 0;

function typeText() {

    if (index < text.length) {
        typingElement.innerHTML += text.charAt(index);
        index++;
    } else {
        index = 0;
        typingElement.innerHTML = "";
    }

    setTimeout(typeText, 150);
}

typeText();

// ==========================
// Back To Top Button
// ==========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// ==========================
// Welcome Message
// ==========================

const welcomeMsg = document.getElementById("welcomeMsg");

welcomeMsg.textContent = "👋 Welcome to my Portfolio Website!";
welcomeMsg.style.opacity = "1";

setTimeout(function () {
    welcomeMsg.style.opacity = "0";
}, 3000);
// ==========================
// Live Clock
// ==========================

const clock = document.getElementById("clock");

function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours ? hours : 12;

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    clock.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;
}

updateClock();
setInterval(updateClock, 1000);
// ==========================
// Scroll Animation
// ==========================

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

hiddenElements.forEach((el) => observer.observe(el));