const heroes = Object.entries(window.heroDatabase || {}).map(([id, hero]) => ({
    ...hero,
    id,
    universe: hero.universe.replace(" COMICS", "")
}));

const heroGrid = document.getElementById("heroGrid");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
const filterButtons = document.querySelectorAll(".filter");
const sortSelect = document.getElementById("sortSelect");
let currentFilter = "all";
let currentSort = "name";

const favoriteIds = () => JSON.parse(localStorage.getItem("heroHubFavorites") || "[]");

function displayHeroes() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const filteredHeroes = heroes.filter(hero => {
        const matchesSearch = hero.name.toLowerCase().includes(searchTerm);
        const matchesFilter = currentFilter === "all" ||
            hero.universe === currentFilter ||
            currentFilter === "favorites" && favoriteIds().includes(hero.id);

        return matchesSearch && matchesFilter;
    });

    filteredHeroes.sort((firstHero, secondHero) => {
        if (currentSort === "power") {
            const firstPower = Object.values(firstHero.stats).reduce((sum, value) => sum + value, 0);
            const secondPower = Object.values(secondHero.stats).reduce((sum, value) => sum + value, 0);
            return secondPower - firstPower;
        }

        return firstHero.name.localeCompare(secondHero.name);
    });

    heroGrid.innerHTML = "";

    filteredHeroes.forEach(hero => {
        const card = document.createElement("article");
        card.className = "hero-card";
        card.innerHTML = `
            <div class="hero-card-image">
                <img src="${hero.image}" alt="${hero.name}" loading="lazy">
            </div>
            <div class="hero-card-content">
                <span class="universe">${hero.universe}</span>
                <h2>${hero.name}</h2>
                <p>${hero.tagline}</p>
                <a class="profile-btn" href="hero.html?hero=${hero.id}">
                    View Profile &rarr;
                </a>
            </div>
        `;

        const image = card.querySelector("img");
        image.addEventListener("error", () => {
            image.src = "assets/hero.jpg";
        }, { once: true });

        heroGrid.appendChild(card);
    });

    noResults.style.display = filteredHeroes.length ? "none" : "block";
}

searchInput.addEventListener("input", displayHeroes);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
        filterButtons.forEach(filterButton => {
            filterButton.classList.toggle("active", filterButton === button);
        });
        displayHeroes();
    });
});

displayHeroes();

sortSelect.addEventListener("change", () => {
    currentSort = sortSelect.value;
    displayHeroes();
});

const requestedUniverse = new URLSearchParams(window.location.search).get("universe");

if (requestedUniverse === "Marvel" || requestedUniverse === "DC") {
    currentFilter = requestedUniverse;
    filterButtons.forEach(button => {
        button.classList.toggle("active", button.dataset.filter === requestedUniverse);
    });
    displayHeroes();
}


// ================= HERO COMPARISON =================

const compareOne = document.getElementById("compareHeroOne");
const compareTwo = document.getElementById("compareHeroTwo");
const compareButton = document.getElementById("compareButton");
const comparisonResult = document.getElementById("comparisonResult");

if (compareOne && compareTwo && compareButton && comparisonResult) {
    heroes.forEach(hero => {
        [compareOne, compareTwo].forEach(select => {
            const option = document.createElement("option");
            option.value = hero.id;
            option.textContent = hero.name;
            select.appendChild(option);
        });
    });

    compareTwo.selectedIndex = Math.min(1, heroes.length - 1);

    compareButton.addEventListener("click", () => {
        const firstHero = heroes.find(hero => hero.id === compareOne.value);
        const secondHero = heroes.find(hero => hero.id === compareTwo.value);
        const statNames = ["strength", "speed", "intelligence", "durability", "combat"];

        comparisonResult.innerHTML = statNames.map(stat => `
            <div class="comparison-stat">
                <div class="comparison-label"><span>${stat}</span><strong>${firstHero.stats[stat]} - ${secondHero.stats[stat]}</strong></div>
                <div class="comparison-bars">
                    <span style="width: ${firstHero.stats[stat]}%"></span>
                    <span style="width: ${secondHero.stats[stat]}%"></span>
                </div>
            </div>
        `).join("");
    });
}
