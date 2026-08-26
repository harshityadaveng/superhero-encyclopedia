// Homepage cards and interactions use the database exposed by hero.js.
const database = window.heroDatabase || {};
const featuredGrid = document.getElementById("featuredGrid");
const popularGrid = document.getElementById("popularGrid");

function imageFallback(image) {
    image.addEventListener("error", () => {
        image.src = "./assets/hero.jpg";
    }, { once: true });
}

function createHeroCard(id, hero) {
    const card = document.createElement("article");
    card.className = "hero-card reveal";
    card.innerHTML = `
        <div class="hero-card-image">
            <img src="./${hero.image}" alt="${hero.name}" loading="lazy">
        </div>
        <div class="hero-card-content">
            <span class="universe">${hero.universe}</span>
            <h2>${hero.name}</h2>
            <p>${hero.tagline}</p>
            <a class="profile-btn" href="hero.html?hero=${id}">View Profile &rarr;</a>
        </div>
    `;
    imageFallback(card.querySelector("img"));
    return card;
}

if (featuredGrid) {
    ["batman", "superman", "spiderman", "ironman", "wonderwoman", "thor"].forEach(id => {
        if (database[id]) featuredGrid.appendChild(createHeroCard(id, database[id]));
    });
}

if (popularGrid) {
    ["batman", "spiderman", "superman", "thor"].forEach(id => {
        if (database[id]) popularGrid.appendChild(createHeroCard(id, database[id]));
    });
}

// Mobile navigation stays keyboard accessible and closes after a selection.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    navLinks.addEventListener("click", event => {
        if (event.target.matches("a")) {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

// Reveal sections and cards as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    revealItems.forEach(item => observer.observe(item));
} else {
    revealItems.forEach(item => item.classList.add("is-visible"));
}
// ================= SCROLL REVEAL =================

const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-scale"
);

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


revealElements.forEach((element) => {

    revealObserver.observe(element);

});