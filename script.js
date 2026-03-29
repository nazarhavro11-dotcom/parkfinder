// дані парків
var parks = [
    {
        id: 1,
        name: "Disneyland",
        city: "Париж",
        price: 50,
        img: "images/disneyland.jpg",
        desc: "Всесвітньо відомий парк розваг з атракціонами, шоу та персонажами Disney.",
        rating: 4.9,
        time: "10:00 - 22:00",
        address: "Boulevard de Parc, Paris",
        attractions: "Гірки, шоу, паради, дитячі зони",
        food: "Ресторани, фастфуд, кафе"
    },
    {
        id: 2,
        name: "Energylandia",
        city: "Краків",
        price: 40,
        img: "images/energylandia.jpg",
        desc: "Найбільший парк атракціонів у Польщі з екстремальними гірками.",
        rating: 4.8,
        time: "09:00 - 21:00",
        address: "Zator, Poland",
        attractions: "Американські гірки, водні атракціони",
        food: "Street food, ресторани"
    },
    {
        id: 3,
        name: "Парк Кожедуба",
        city: "Суми",
        price: 10,
        img: "images/kozhedub.jpg",
        desc: "Зелений парк для прогулянок та відпочинку в центрі міста.",
        rating: 4.5,
        time: "08:00 - 20:00",
        address: "Суми, центр",
        attractions: "Прогулянки, дитячі майданчики",
        food: "Кав'ярні поруч"
    },
    {
        id: 4,
        name: "Парк Казка",
        city: "Суми",
        price: 8,
        img: "images/skazka.jpg",
        desc: "Дитячий парк з казковою атмосферою для сімей з дітьми.",
        rating: 4.6,
        time: "09:00 - 19:00",
        address: "Суми",
        attractions: "Каруселі, дитячі зони",
        food: "Морозиво, кафе"
    }
];

var favorites = [];
var tickets = [];
var currentPark = null;

// навігація між сторінками
function nav(pageId) {
    var pages = document.querySelectorAll('.page');
    for (var i = 0; i < pages.length; i++) {
        pages[i].classList.remove('active');
    }
    document.getElementById(pageId).classList.add('active');

    if (pageId === "home") {
        document.getElementById("home-title").innerText = "Популярні парки";
        renderCards(parks.slice(0, 3), "popular");
    }
    if (pageId === "catalog") {
        renderCards(parks, "catalog-list");
    }
    if (pageId === "tickets") {
        renderTickets();
    }
    if (pageId === "profile") {
        updateProfileStats();
        renderFavorites();
        renderProfileTickets();
    }
}

function renderCards(list, containerId) {
    var el = document.getElementById(containerId);
    el.innerHTML = "";

    for (var i = 0; i < list.length; i++) {
        var p = list[i];
        var favBtn = favorites.indexOf(p.id) !== -1 ? "✅ Додано" : "❤️ В обране";

        el.innerHTML += '<div class="card" onclick="openDetails(' + p.id + ')">' +
            '<div class="card-img"><img src="' + p.img + '" alt="' + p.name + '"></div>' +
            '<div class="card-content">' +
            '<h3>' + p.name + '</h3>' +
            '<p> ' + p.city + '</p>' +
            '<p>' + p.price + '$</p>' +
            '<button onclick="event.stopPropagation(); toggleFav(' + p.id + ')">' + favBtn + '</button>' +
            '<button onclick="event.stopPropagation(); buyTicket(' + p.id + ')"> Купити</button>' +
            '</div></div>';
    }
}

function renderTickets() {
    var el = document.getElementById("tickets-list");
    el.innerHTML = "";

    if (tickets.length === 0) {
        el.innerHTML = "<p>У вас ще немає квитків </p>";
        return;
    }

    for (var i = 0; i < tickets.length; i++) {
        var t = tickets[i];
        el.innerHTML += '<div class="card">' +
            '<div class="card-img"><img src="' + t.img + '"></div>' +
            '<div class="card-content">' +
            '<h3>' + t.name + '</h3>' +
            '<p> ' + t.city + '</p>' +
            '<p> ' + t.count + ' квитків</p>' +
            '<p>' + t.total + '$</p>' +
            '</div></div>';
    }
}

function renderProfileTickets() {
    var el = document.getElementById("profile-tickets");
    el.innerHTML = "";

    if (tickets.length === 0) {
        el.innerHTML = "<p>Немає квитків </p>";
        return;
    }

    // показуємо останні 3
    var last = tickets.slice(-3);
    for (var i = 0; i < last.length; i++) {
        el.innerHTML += '<p> ' + last[i].name + ' — ' + last[i].count + ' квитків</p>';
    }
}

function updateProfileStats() {
    var user = null;
    try {
        user = JSON.parse(localStorage.getItem("user"));
    } catch(e) {}

    var statsEl = document.getElementById("stats");
    if (user) {
        statsEl.innerText = " " + user.name + " | Квитків: " + tickets.length + " | Обраних: " + favorites.length;
    } else {
        statsEl.innerText = "Квитків: " + tickets.length + " | Обраних: " + favorites.length;
    }
}

// додати або прибрати з обраного
function toggleFav(id) {
    var idx = favorites.indexOf(id);
    if (idx !== -1) {
        favorites.splice(idx, 1);
    } else {
        favorites.push(id);
    }
    renderCards(parks, "catalog-list");
    renderCards(parks.slice(0, 3), "popular");
}

function renderFavorites() {
    var list = document.getElementById("fav-list");
    list.innerHTML = "";

    if (favorites.length === 0) {
        list.innerHTML = "<p>Немає обраних </p>";
        return;
    }

    for (var i = 0; i < parks.length; i++) {
        if (favorites.indexOf(parks[i].id) !== -1) {
            list.innerHTML += '<li style="cursor:pointer; margin:10px 0;" onclick="buyTicket(' + parks[i].id + ')">❤️ ' + parks[i].name + ' (' + parks[i].city + ')</li>';
        }
    }
}

// пошук
function search() {
    var val = document.getElementById("search").value.toLowerCase().trim();

    if (val === "") {
        alert("Введи назву парку");
        return;
    }

    var result = [];
    for (var i = 0; i < parks.length; i++) {
        if (parks[i].name.toLowerCase().indexOf(val) !== -1 || parks[i].city.toLowerCase().indexOf(val) !== -1) {
            result.push(parks[i]);
        }
    }

    var titleEl = document.getElementById("home-title");

    if (result.length === 0) {
        titleEl.innerText = "Нічого не знайдено 😢";
        document.getElementById("popular").innerHTML = "";
        return;
    }

    titleEl.innerText = "Результати пошуку ";
    renderCards(result, "popular");
}

// фільтр у каталозі
function filter() {
    var sel = document.getElementById("filter");
    var val = sel.value;
    var data = parks;

    if (val === "cheap") {
        data = [];
        for (var i = 0; i < parks.length; i++) {
            if (parks[i].price <= 15) data.push(parks[i]);
        }
    } else if (val === "expensive") {
        data = [];
        for (var i = 0; i < parks.length; i++) {
            if (parks[i].price > 15) data.push(parks[i]);
        }
    }

    renderCards(data, "catalog-list");
}

// детальна сторінка парку
function openDetails(id) {
    var p = null;
    for (var i = 0; i < parks.length; i++) {
        if (parks[i].id === id) { p = parks[i]; break; }
    }

    if (!p) return;

    document.getElementById("details-content").innerHTML =
        '<div class="details">' +
        '<div class="details-img"><img src="' + p.img + '"></div>' +
        '<div class="details-info">' +
        '<h1>' + p.name + '</h1>' +
        '<p class="location">📍 ' + p.city + '</p>' +
        '<div class="price">💵 ' + p.price + '$ / квиток</div>' +
        '<p>⭐ Рейтинг: ' + p.rating + '</p>' +
        '<p>🕒 Графік: ' + p.time + '</p>' +
        '<p>📍 Адреса: ' + p.address + '</p>' +
        '<h3>🎢 Атракціони</h3><p>' + p.attractions + '</p>' +
        '<h3>🍔 Харчування</h3><p>' + p.food + '</p>' +
        '<h3>📖 Опис</h3><p class="desc">' + p.desc + '</p>' +
        '<button onclick="buyTicket(' + p.id + ')">🎟 Купити квиток</button>' +
        '</div></div>';

    nav("details");
}

// сторінка купівлі квитка
function buyTicket(id) {
    for (var i = 0; i < parks.length; i++) {
        if (parks[i].id === id) {
            currentPark = parks[i];
            break;
        }
    }

    document.getElementById("buy-card").innerHTML =
        '<div class="card-img"><img src="' + currentPark.img + '"></div>' +
        '<div class="card-content">' +
        '<h3>' + currentPark.name + '</h3>' +
        '<p>📍 ' + currentPark.city + '</p>' +
        '<p>💵 ' + currentPark.price + '$</p>' +
        '</div>';

    nav("buy");
}

function confirmBuy() {
    var countEl = document.getElementById("ticket-count");
    var count = parseInt(countEl.value);

    if (!count || count < 1) {
        alert("Введи кількість квитків");
        return;
    }

    var total = currentPark.price * count;

    tickets.push({
        name: currentPark.name,
        city: currentPark.city,
        price: currentPark.price,
        img: currentPark.img,
        count: count,
        total: total
    });

    document.getElementById("buy-result").innerText = "Куплено " + count + " квитків на суму " + total + "$";
    countEl.value = "";
}

// реєстрація
function register() {
    var name = document.getElementById("username").value;
    var email = document.getElementById("email").value;

    if (!name || !email) {
        alert("Заповни всі поля");
        return;
    }

    localStorage.setItem("user", JSON.stringify({ name: name, email: email }));
    document.getElementById("auth-result").innerText = "✅ Ви зареєстровані!";
}

// нотатки
function saveNotes() {
    var txt = document.getElementById("notes").value;
    localStorage.setItem("notes", txt);
}

// тема
function toggleTheme() {
    document.body.classList.toggle("dark");
    var isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
}

// ініціалізація при завантаженні
document.addEventListener("DOMContentLoaded", function() {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }

    var searchInput = document.getElementById("search");
    if (searchInput) {
        searchInput.addEventListener("keypress", function(e) {
            if (e.key === "Enter") search();
        });
    }

    var notesEl = document.getElementById("notes");
    if (notesEl) {
        notesEl.value = localStorage.getItem("notes") || "";
    }

    nav("home");
});
