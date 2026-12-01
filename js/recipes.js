// recipes.js — карточкалар, іздеу, сүзгі және модальды терезе
//карточкалардан керек рецепті тез табу
//кейбір карточкаларға рецепттер жақын арада қосылады

const list = document.getElementById("recipeList");
const searchInput = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResult = document.getElementById("noResult");

const sortSelect = document.getElementById("sort");
const favBtn = document.getElementById("favOnly");
const favCount = document.getElementById("favCount");

let currentCategory = "all";
let favOnly = false;

// карточкаларды экранға шығару
function showRecipes(arr) {
    list.innerHTML = "";

    if (arr.length === 0) {
        noResult.style.display = "block";
        return;
    }
    noResult.style.display = "none";

    arr.forEach(function (recipe) {
        const card = document.createElement("article");
        card.className = "recipe-card";

        const img = document.createElement("img");
        img.src = recipe.image;
        img.alt = recipe.name;

        const info = document.createElement("div");
        info.className = "recipe-info";

        const cat = document.createElement("span");
        cat.className = "category";
        cat.textContent = recipe.category;

        const title = document.createElement("h3");
        title.textContent = recipe.name;

        const text = document.createElement("p");
        text.textContent = recipe.text;

        const time = document.createElement("p");
        time.className = "time";
        time.textContent = "⏱ " + recipe.time + " минут · " + recipe.level;

        const btn = document.createElement("button");
        btn.className = "more-btn";
        btn.textContent = "Толығырақ";
        btn.addEventListener("click", function () {
            openModal(recipe);
        });

        // таңдаулыларға қосу түймесі (favourites.js)
        const heart = document.createElement("button");
        heart.className = "heart-btn";
        heart.textContent = isFavourite(recipe.id) ? "❤️" : "🤍";
        heart.addEventListener("click", function () {
            toggleFavourite(recipe.id);
            updateList();
        });

        info.append(cat, title, text, time, btn, heart);
        card.append(img, info);
        list.appendChild(card);
    });
}

// іздеу + сүзгі бірге жұмыс істейді
function updateList() {
    const word = searchInput.value.trim().toLowerCase();

    const result = recipes.filter(function (r) {
        const okName = r.name.toLowerCase().includes(word);
        const okCat = currentCategory === "all" || r.category === currentCategory;
        const okFav = !favOnly || isFavourite(r.id);
        return okName && okCat && okFav;
    });

    // сұрыптау
    const sortValue = sortSelect.value;
    if (sortValue === "name") {
        result.sort(function (a, b) { return a.name.localeCompare(b.name); });
    } else if (sortValue === "time") {
        result.sort(function (a, b) { return a.time - b.time; });
    }

    favCount.textContent = favourites.length;

    showRecipes(result);
}

searchInput.addEventListener("input", updateList);
sortSelect.addEventListener("change", updateList);

favBtn.addEventListener("click", function () {
    favOnly = !favOnly;
    favBtn.classList.toggle("active");
    updateList();
});

filterButtons.forEach(function (button) {
    if (button.id === "favOnly") return;
    button.addEventListener("click", function () {
        filterButtons.forEach(function (b) { if (b.id !== "favOnly") b.classList.remove("active"); });
        button.classList.add("active");
        currentCategory = button.dataset.cat;
        updateList();
    });
});

// ===== Модальды терезе =====
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");

function openModal(recipe) {
    let linkHtml = "";
    if (recipe.link !== "") {
        linkHtml = '<a class="main-button" href="' + recipe.link + '">Дайындау жолын көру →</a>';
    } else {
        linkHtml = '<p class="time">Толық рецепт жақында қосылады 🙂</p>';
    }

    modalContent.innerHTML =
        '<img src="' + recipe.image + '" alt="' + recipe.name + '">' +
        "<h2>" + recipe.name + "</h2>" +
        "<p>" + recipe.text + "</p>" +
        "<p><b>Санаты:</b> " + recipe.category + "<br><b>Уақыты:</b> " + recipe.time +
        " минут<br><b>Күрделілігі:</b> " + recipe.level + "</p>" + linkHtml;

    modal.classList.add("open");
}

function closeModal() {
    modal.classList.remove("open");
}

modalClose.addEventListener("click", closeModal);

// терезенің сыртын басқанда жабылады
modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
});

// Esc пернесі
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
});

// бет ашылғанда барлық рецепттерді көрсетеміз
updateList();
