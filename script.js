
const cars = [
    {
        id: 1,
        name: "Toyota Camry 70",
        brand: "Toyota",
        year: 2021,
        price: 14500000,
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800",
        phone: "+77001234567"
    },
    {
        id: 2,
        name: "BMW 530i",
        brand: "BMW",
        year: 2022,
        price: 22000000,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
        phone: "+77005554433"
    },
    {
        id: 3,
        name: "Mercedes-Benz E-Class",
        brand: "Mercedes",
        year: 2020,
        price: 19000000,
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800",
        phone: "+77007778899"
    },
    {
        id: 4,
        name: "Hyundai Sonata",
        brand: "Hyundai",
        year: 2023,
        price: 12500000,
        image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800",
        phone: "+77001112233"
    },
    {
        id: 5,
        name: "Kia K5",
        brand: "Kia",
        year: 2022,
        price: 11500000,
        image: "https://images.unsplash.com/photo-1582639510494-c80b5de9f148?w=800",
        phone: "+77009998877"
    }
];

let favorites = JSON.parse(
    localStorage.getItem("favorites") || "[]"
);

function formatPrice(price) {
    return new Intl.NumberFormat("kk-KZ").format(price) + " ₸";
}

function renderCars() {
    const grid = document.getElementById("carGrid");

    const search = document.getElementById("search")
        .value.toLowerCase();

    const brand = document.getElementById("brand").value;
    const sort = document.getElementById("sort").value;

    let filtered = cars.filter(car => {
        return car.name.toLowerCase().includes(search) &&
            (!brand || car.brand === brand);
    });

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (filtered.length === 0) {
        grid.innerHTML = '<div class="empty">Көлік табылмады!</div>';
        return;
    }

    grid.innerHTML = filtered.map(car => `
        <div class="car-card">
            <img src="${escapeHTML(car.image)}"
                 alt="${escapeHTML(car.name)}"
                 onerror="this.src='https://placehold.co/600x400?text=AutoMarket'">

            <div class="car-info">
                <h3>${escapeHTML(car.name)}</h3>

                <p>Маркасы: ${escapeHTML(car.brand)}</p>
                <p>Шыққан жылы: ${car.year}</p>

                <div class="price">
                    ${formatPrice(car.price)}
                </div>

                <div class="car-actions">
                    <a href="tel:${escapeHTML(car.phone)}">
                        Хабарласу
                    </a>

                    <button class="favorite"
                        onclick="toggleFavorite(${car.id})">
                        ${favorites.includes(car.id) ? "♥" : "♡"}
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    renderCars();
}

function openModal() {
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

document.getElementById("carForm").addEventListener(
    "submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("carName").value.trim();
        const brand = document.getElementById("carBrand").value.trim();
        const year = Number(document.getElementById("carYear").value);
        const price = Number(document.getElementById("carPrice").value);
        const image = document.getElementById("carImage").value.trim();
        const phone = document.getElementById("carPhone").value.trim();

        if (
            !name || !brand || !image || !phone ||
            !Number.isInteger(year) || year < 1900 ||
            year > new Date().getFullYear() + 1 ||
            !Number.isFinite(price) || price <= 0
        ) {
            alert("Мәліметтерді дұрыс толтырыңыз!");
            return;
        }

        if (!/^https?:\/\//i.test(image)) {
            alert("Суреттің дұрыс URL сілтемесін енгізіңіз!");
            return;
        }

        cars.unshift({
            id: Date.now(),
            name,
            brand,
            year,
            price,
            image,
            phone
        });

        renderCars();
        this.reset();
        closeModal();

        alert("Көлігіңіз сәтті қосылды!");
    }
);

document.getElementById("search")
    .addEventListener("input", renderCars);

document.getElementById("brand")
    .addEventListener("change", renderCars);

document.getElementById("sort")
    .addEventListener("change", renderCars);

renderCars();
