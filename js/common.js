// common.js — работает на всех страницах
// common.js — бургер-меню, тема, кнопка "наверх"
//изменили js/common.js → добавили комментарий над кнопкой
// изменили js/common.js → добавили комментарий над темой
// 1) Бургер-меню 2) Тема с localStorage 3) Кнопка "наверх"

// ===== 1. Бургер-меню =====
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

if (burger && menu) {
    burger.addEventListener("click", function () {
        menu.classList.toggle("open");
        burger.classList.toggle("open");
    });

    const menuLinks = menu.querySelectorAll("a");
    menuLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            menu.classList.remove("open");
            burger.classList.remove("open");
        });
    });
}

// ===== 2. Тема (сохраняется в localStorage) =====
const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        themeBtn.textContent = "☀️";
    }

    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark");
        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
            themeBtn.textContent = "☀️";
        } else {
            localStorage.setItem("theme", "light");
            themeBtn.textContent = "🌙";
        }
    });
}

// ===== 3. Кнопка "наверх" =====
const toTop = document.getElementById("toTop");

if (toTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            toTop.classList.add("show");
        } else {
            toTop.classList.remove("show");
        }
    });

    toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}