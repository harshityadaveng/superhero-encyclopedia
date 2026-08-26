const heroes = {

    batman: {

        name: "BATMAN",

        realName: "Bruce Wayne",

        universe: "DC COMICS",

        tagline: "The Dark Knight",

        image: "assets/batman.jpg",

        firstAppearance: "Detective Comics #27",

        creator: "Bob Kane & Bill Finger",

        origin:
            "Bruce Wayne witnessed the murder of his parents when he was a child. Driven by a desire to fight crime and protect Gotham City, he trained himself to become a master detective and martial artist. Using advanced technology, strategy and fear as his weapons, he became Batman.",

        powers: [
            "Peak Human Strength",
            "Master Martial Artist",
            "Genius-Level Intelligence",
            "Master Detective",
            "Stealth",
            "Strategic Thinking"
        ],

        weaknesses: [
            "No Superpowers",
            "Human Physiology",
            "Can Be Injured",
            "Emotional Attachments"
        ],

        equipment: [
            "Batarang",
            "Utility Belt",
            "Batmobile",
            "Grappling Gun",
            "Batcomputer"
        ],

        allies: [
            "Robin",
            "Nightwing",
            "Batgirl",
            "Commissioner Gordon",
            "Justice League"
        ],

        enemies: [
            "Joker",
            "Bane",
            "Riddler",
            "Penguin",
            "Two-Face"
        ],

        stats: { strength: 70, speed: 60, intelligence: 100, durability: 65, combat: 100 },
        movies: [
            { title: "The Dark Knight", year: "2008" },
            { title: "Batman Begins", year: "2005" },
            { title: "The Batman", year: "2022" }
        ],
        comics: ["Batman: Year One", "The Long Halloween", "The Killing Joke", "Batman: Hush"]
    },


    superman: {

        name: "SUPERMAN",

        realName: "Clark Kent / Kal-El",

        universe: "DC COMICS",

        tagline: "The Man of Steel",

        image: "assets/superman.jpg",

        firstAppearance: "Action Comics #1",

        creator: "Jerry Siegel & Joe Shuster",

        origin:
            "Born on the planet Krypton, Kal-El was sent to Earth as an infant before Krypton's destruction. Raised by the Kent family in Smallville, he developed incredible abilities under Earth's yellow sun and eventually became Superman, protecting humanity and fighting for justice.",

        powers: [
            "Super Strength",
            "Super Speed",
            "Flight",
            "Heat Vision",
            "X-Ray Vision",
            "Super Hearing",
            "Invulnerability"
        ],

        weaknesses: [
            "Kryptonite",
            "Red Sunlight",
            "Magic",
            "Powerful Energy"
        ],

        equipment: [
            "Superman Suit",
            "Superman Shield"
        ],

        allies: [
            "Lois Lane",
            "Batman",
            "Wonder Woman",
            "Justice League"
        ],

        enemies: [
            "Lex Luthor",
            "General Zod",
            "Doomsday",
            "Brainiac"
        ],

        stats: { strength: 100, speed: 95, intelligence: 85, durability: 100, combat: 85 },
        movies: [
            { title: "Man of Steel", year: "2013" },
            { title: "Batman v Superman", year: "2016" },
            { title: "Justice League", year: "2017" }
        ],
        comics: ["All-Star Superman", "Superman: Red & Blue", "The Death of Superman", "Kingdom Come"]
    },


    spiderman: {

        name: "SPIDER-MAN",

        realName: "Peter Parker",

        universe: "MARVEL",

        tagline: "Your Friendly Neighborhood Spider-Man",

        image: "assets/spiderman.jpg",

        firstAppearance: "Amazing Fantasy #15",

        creator: "Stan Lee & Steve Ditko",

        origin:
            "Peter Parker was an ordinary teenager who gained incredible abilities after being bitten by a radioactive spider. After the death of his Uncle Ben, Peter learned that great power comes with great responsibility and decided to use his abilities to protect others.",

        powers: [
            "Super Strength",
            "Spider-Sense",
            "Wall Crawling",
            "Super Agility",
            "Enhanced Reflexes",
            "Web Shooting"
        ],

        weaknesses: [
            "Human Vulnerability",
            "Limited Stamina",
            "Emotional Attachments"
        ],

        equipment: [
            "Web Shooters",
            "Spider Suit",
            "Spider Tracers"
        ],

        allies: [
            "Iron Man",
            "Mary Jane Watson",
            "Avengers",
            "Miles Morales"
        ],

        enemies: [
            "Green Goblin",
            "Doctor Octopus",
            "Venom",
            "Sandman",
            "Mysterio"
        ],

        stats: { strength: 80, speed: 90, intelligence: 95, durability: 75, combat: 90 },
        movies: [
            { title: "Spider-Man", year: "2002" },
            { title: "Spider-Man 2", year: "2004" },
            { title: "Spider-Man: Homecoming", year: "2017" },
            { title: "Spider-Man: No Way Home", year: "2021" }
        ],
        comics: ["Amazing Fantasy #15", "Spider-Man: Blue", "Kraven's Last Hunt", "Spider-Verse"]
    },


    ironman: {

        name: "IRON MAN",

        realName: "Tony Stark",

        universe: "MARVEL",

        tagline: "Genius. Billionaire. Playboy. Philanthropist.",

        image: "assets/ironman.jpg",

        firstAppearance: "Tales of Suspense #39",

        creator: "Stan Lee, Larry Lieber, Don Heck & Jack Kirby",

        origin:
            "Tony Stark is a brilliant inventor and billionaire industrialist. After being captured and seriously injured, he created an armored suit to survive. He continued improving the technology and eventually became the superhero known as Iron Man.",

        powers: [
            "Genius Intelligence",
            "Engineering",
            "Advanced Technology",
            "Flight",
            "Energy Weapons",
            "Super Armor"
        ],

        weaknesses: [
            "Human Without Armor",
            "Technology Dependence",
            "Limited Armor Energy"
        ],

        equipment: [
            "Iron Man Armor",
            "Arc Reactor",
            "Repulsors",
            "JARVIS",
            "Various Armor Models"
        ],

        allies: [
            "Captain America",
            "Thor",
            "Spider-Man",
            "Avengers"
        ],

        enemies: [
            "Thanos",
            "Obadiah Stane",
            "Mandarin",
            "Ultron"
        ],

        stats: { strength: 85, speed: 80, intelligence: 100, durability: 90, combat: 80 },
        movies: [
            { title: "Iron Man", year: "2008" },
            { title: "Iron Man 2", year: "2010" },
            { title: "Iron Man 3", year: "2013" },
            { title: "Avengers: Endgame", year: "2019" }
        ],
        comics: ["Iron Man: Extremis", "Demon in a Bottle", "Iron Man: Armor Wars"]
    },

    wonderwoman: {
        name: "WONDER WOMAN",
        realName: "Diana Prince",
        universe: "DC COMICS",
        tagline: "Princess of Themyscira",
        image: "assets/wonderwoman.jpg",
        firstAppearance: "All Star Comics #8",
        creator: "William Moulton Marston",
        origin: "Diana is an Amazon warrior princess from Themyscira who leaves her island to fight for peace and justice.",
        powers: ["Super Strength", "Flight", "Combat Mastery", "Enhanced Durability"],
        weaknesses: ["Powerful Magic", "Certain Divine Weapons"],
        equipment: ["Lasso of Truth", "Bracelets", "Sword", "Shield"],
        allies: ["Superman", "Batman", "Steve Trevor", "Justice League"],
        enemies: ["Ares", "Cheetah", "Circe", "Doctor Psycho"],
        stats: { strength: 95, speed: 90, intelligence: 85, durability: 95, combat: 100 },
        movies: [{ title: "Wonder Woman", year: "2017" }, { title: "Wonder Woman 1984", year: "2020" }, { title: "Justice League", year: "2017" }],
        comics: ["Wonder Woman: Year One", "The Hiketeia", "Wonder Woman: Dead Earth"]
    },

    flash: {
        name: "THE FLASH",
        realName: "Barry Allen",
        universe: "DC COMICS",
        tagline: "The Fastest Man Alive",
        image: "assets/flash.jpg",
        firstAppearance: "Showcase #4",
        creator: "Robert Kanigher, Carmine Infantino & John Broome",
        origin: "Barry Allen gained incredible speed after being struck by lightning and became connected to the Speed Force.",
        powers: ["Super Speed", "Speed Force", "Time Travel", "Phasing"],
        weaknesses: ["Physical Exhaustion", "Speed Force Disruption"],
        equipment: ["Flash Suit", "Cosmic Treadmill"],
        allies: ["Batman", "Superman", "Green Lantern", "Justice League"],
        enemies: ["Reverse-Flash", "Captain Cold", "Gorilla Grodd"],
        stats: { strength: 70, speed: 100, intelligence: 90, durability: 70, combat: 80 },
        movies: [{ title: "The Flash", year: "2023" }, { title: "Justice League", year: "2017" }],
        comics: ["The Flash: Rebirth", "Flashpoint", "The Flash: Year One"]
    },

    aquaman: {
        name: "AQUAMAN",
        realName: "Arthur Curry",
        universe: "DC COMICS",
        tagline: "King of Atlantis",
        image: "assets/aquaman.jpg",
        firstAppearance: "More Fun Comics #73",
        creator: "Paul Norris & Mort Weisinger",
        origin: "Arthur Curry is the son of a human lighthouse keeper and Atlantean royalty who becomes king of Atlantis.",
        powers: ["Super Strength", "Underwater Breathing", "Super Swimming", "Marine Telepathy"],
        weaknesses: ["Dehydration", "Certain Magic"],
        equipment: ["Trident of Neptune", "Atlantean Armor"],
        allies: ["Mera", "Batman", "Superman", "Justice League"],
        enemies: ["Black Manta", "Ocean Master", "Orm"],
        stats: { strength: 90, speed: 75, intelligence: 75, durability: 95, combat: 90 },
        movies: [{ title: "Aquaman", year: "2018" }, { title: "Aquaman and the Lost Kingdom", year: "2023" }],
        comics: ["Aquaman: The Trench", "Aquaman: Year One", "Death of a King"]
    },

    greenlantern: {
        name: "GREEN LANTERN",
        realName: "Hal Jordan",
        universe: "DC COMICS",
        tagline: "Guardian of the Universe",
        image: "assets/greenlantern.jpg",
        firstAppearance: "Showcase #22",
        creator: "John Broome & Gil Kane",
        origin: "Hal Jordan was chosen by a power ring and became a member of the Green Lantern Corps.",
        powers: ["Energy Constructs", "Flight", "Force Fields", "Energy Manipulation"],
        weaknesses: ["Ring Energy Limit", "Ring Dependency"],
        equipment: ["Power Ring", "Lantern Battery", "Green Lantern Suit"],
        allies: ["John Stewart", "Batman", "Superman", "Green Lantern Corps"],
        enemies: ["Sinestro", "Atrocitus", "Black Hand"],
        stats: { strength: 80, speed: 85, intelligence: 85, durability: 90, combat: 85 },
        movies: [{ title: "Green Lantern", year: "2011" }],
        comics: ["Green Lantern: Rebirth", "Blackest Night", "Sinestro Corps War"]
    },

    captainamerica: {
        name: "CAPTAIN AMERICA",
        realName: "Steve Rogers",
        universe: "MARVEL",
        tagline: "The First Avenger",
        image: "assets/captainamerica.jpg",
        firstAppearance: "Captain America Comics #1",
        creator: "Joe Simon & Jack Kirby",
        origin: "Steve Rogers was transformed by the Super-Soldier experiment and became a symbol of courage and freedom.",
        powers: ["Super Soldier Strength", "Enhanced Speed", "Enhanced Reflexes", "Master Combatant"],
        weaknesses: ["Human Limitations", "Can Be Injured"],
        equipment: ["Vibranium Shield", "Captain America Suit", "Motorcycle"],
        allies: ["Iron Man", "Thor", "Falcon", "Avengers"],
        enemies: ["Red Skull", "Baron Zemo", "Hydra"],
        stats: { strength: 85, speed: 80, intelligence: 85, durability: 85, combat: 100 },
        movies: [{ title: "Captain America: The First Avenger", year: "2011" }, { title: "The Winter Soldier", year: "2014" }, { title: "Civil War", year: "2016" }],
        comics: ["Captain America: The Winter Soldier", "Civil War", "Captain America: The Death of Captain America"]
    },

    thor: {
        name: "THOR",
        realName: "Thor Odinson",
        universe: "MARVEL",
        tagline: "The God of Thunder",
        image: "assets/thor.jpg",
        firstAppearance: "Journey into Mystery #83",
        creator: "Stan Lee, Larry Lieber & Jack Kirby",
        origin: "Thor is the Asgardian God of Thunder who became a protector of Asgard and Earth.",
        powers: ["Godlike Strength", "Lightning Manipulation", "Super Durability", "Weather Manipulation"],
        weaknesses: ["Powerful Magic", "Divine Limitations"],
        equipment: ["Mjolnir", "Stormbreaker", "Asgardian Armor"],
        allies: ["Iron Man", "Captain America", "Loki", "Avengers"],
        enemies: ["Loki", "Thanos", "Hela", "Gorr"],
        stats: { strength: 100, speed: 85, intelligence: 80, durability: 100, combat: 95 },
        movies: [{ title: "Thor", year: "2011" }, { title: "Thor: Ragnarok", year: "2017" }, { title: "Avengers: Infinity War", year: "2018" }, { title: "Thor: Love and Thunder", year: "2022" }],
        comics: ["Thor: God of Thunder", "The Mighty Thor", "Thor: Ragnarok"]
    },

    hulk: {
        name: "HULK",
        realName: "Bruce Banner",
        universe: "MARVEL",
        tagline: "The Strongest Avenger",
        image: "assets/hulk.jpg",
        firstAppearance: "The Incredible Hulk #1",
        creator: "Stan Lee & Jack Kirby",
        origin: "Bruce Banner was exposed to gamma radiation and transformed into the powerful Hulk.",
        powers: ["Incredible Strength", "Super Durability", "Regeneration", "Super Jumping"],
        weaknesses: ["Emotional Instability", "Mental Manipulation"],
        equipment: ["Gamma Technology", "Laboratory Equipment"],
        allies: ["Iron Man", "Thor", "Captain America", "Avengers"],
        enemies: ["Abomination", "Leader", "Red Hulk", "Thanos"],
        stats: { strength: 100, speed: 70, intelligence: 80, durability: 100, combat: 90 },
        movies: [{ title: "The Incredible Hulk", year: "2008" }, { title: "The Avengers", year: "2012" }, { title: "Avengers: Endgame", year: "2019" }],
        comics: ["Planet Hulk", "World War Hulk", "Immortal Hulk"]
    },

    blackpanther: {
        name: "BLACK PANTHER",
        realName: "T'Challa",
        universe: "MARVEL",
        tagline: "King of Wakanda",
        image: "assets/blackpanther.jpg",
        firstAppearance: "Fantastic Four #52",
        creator: "Stan Lee & Jack Kirby",
        origin: "T'Challa is the king and protector of Wakanda, empowered by the Heart-Shaped Herb.",
        powers: ["Enhanced Strength", "Enhanced Speed", "Enhanced Senses", "Master Martial Artist"],
        weaknesses: ["Human Limitations", "Can Be Injured"],
        equipment: ["Vibranium Suit", "Vibranium Claws", "Kimoyo Beads"],
        allies: ["Shuri", "Okoye", "Captain America", "Avengers"],
        enemies: ["Killmonger", "Ulysses Klaw", "Namor"],
        stats: { strength: 80, speed: 85, intelligence: 95, durability: 85, combat: 95 },
        movies: [{ title: "Black Panther", year: "2018" }, { title: "Black Panther: Wakanda Forever", year: "2022" }],
        comics: ["Black Panther: A Nation Under Our Feet", "Black Panther: Who Is the Black Panther?", "Black Panther: The Client"]
    }

};

window.heroDatabase = heroes;

// ================= GET HERO FROM URL =================

if (document.getElementById("heroName")) {

const params = new URLSearchParams(window.location.search);

const heroId = params.get("hero");


// ================= SELECT HERO =================

const hero = heroes[heroId];

if (!hero) {
    window.location.replace("heroes.html");
} else {


// ================= DISPLAY BASIC DATA =================

document.getElementById("heroName").textContent = hero.name;

document.getElementById("heroRealName").textContent = hero.realName;

document.getElementById("heroUniverse").textContent = hero.universe;

document.getElementById("heroTagline").textContent = hero.tagline;

document.getElementById("heroImage").src = hero.image;

document.getElementById("heroImage").alt = hero.name;

document.getElementById("heroImage").addEventListener("error", event => {
    event.currentTarget.src = "assets/hero.jpg";
}, { once: true });

const favoriteButton = document.getElementById("favoriteButton");
const favoriteStorageKey = "heroHubFavorites";
let favoriteIds = JSON.parse(localStorage.getItem(favoriteStorageKey) || "[]");

function updateFavoriteButton() {
    const isFavorite = favoriteIds.includes(heroId);
    favoriteButton.textContent = isFavorite ? "★ Remove from Favorites" : "☆ Add to Favorites";
    favoriteButton.setAttribute("aria-pressed", String(isFavorite));
}

updateFavoriteButton();

favoriteButton.addEventListener("click", () => {
    favoriteIds = favoriteIds.includes(heroId)
        ? favoriteIds.filter(id => id !== heroId)
        : [...favoriteIds, heroId];
    localStorage.setItem(favoriteStorageKey, JSON.stringify(favoriteIds));
    updateFavoriteButton();
});

document.getElementById("realName").textContent = hero.realName;

document.getElementById("universe").textContent = hero.universe;

document.getElementById("firstAppearance").textContent =
    hero.firstAppearance;

document.getElementById("creator").textContent =
    hero.creator;

document.getElementById("origin").textContent =
    hero.origin;


// ================= POWER LEVEL =================

const powerLevels = hero.stats;

Object.entries(powerLevels).forEach(([stat, value]) => {
    const valueElement = document.getElementById(`${stat}Value`);
    const barElement = document.getElementById(`${stat}Bar`);

    if (valueElement && barElement) {
        valueElement.textContent = value;
        barElement.style.width = `${value}%`;
    }
});


// ================= MOVIES AND COMICS =================

function createListItems(containerId, items) {
    const container = document.getElementById(containerId);

    container.innerHTML = "";

    items.forEach(item => {
        const listItem = document.createElement("div");

        listItem.classList.add(containerId === "movies" ? "movie-item" : "comic-item");

        if (containerId === "movies") {
            listItem.textContent = `${item.title} (${item.year})`;
        } else {
            listItem.textContent = item;
        }
        container.appendChild(listItem);
    });
}

createListItems("movies", hero.movies);
createListItems("comics", hero.comics);


// ================= RELATED HEROES =================

const relatedHeroesContainer = document.getElementById("relatedHeroes");
const relatedHeroes = Object.entries(heroes)
    .filter(([id, relatedHero]) => id !== heroId && relatedHero.universe === hero.universe)
    .slice(0, 3);

relatedHeroesContainer.innerHTML = relatedHeroes.map(([id, relatedHero]) => `
    <a class="related-hero" href="hero.html?hero=${id}">
        <strong>${relatedHero.name}</strong>
        <span>${relatedHero.tagline}</span>
    </a>
`).join("");


// ================= CREATE TAGS =================

function createTags(containerId, items) {
    const container = document.getElementById(containerId);

    container.innerHTML = "";

    items.forEach(item => {
        const tag = document.createElement("span");

        tag.classList.add("tag");
        tag.textContent = item;
        container.appendChild(tag);
    });
}

createTags("powers", hero.powers);
createTags("equipment", hero.equipment);
createTags("allies", hero.allies);
createTags("enemies", hero.enemies);


// ================= WEAKNESSES =================

const weaknessesContainer = document.getElementById("weaknesses");

weaknessesContainer.innerHTML = "";

hero.weaknesses.forEach(weakness => {
    const listItem = document.createElement("li");

    listItem.textContent = weakness;
    weaknessesContainer.appendChild(listItem);
});

}
}
// =====================================================
// LOAD API INFORMATION
// =====================================================

async function loadApiInformation() {

    const loading =
        document.getElementById("apiLoading");

    const content =
        document.getElementById("apiContent");

    const error =
        document.getElementById("apiError");


    // Show loading

    if (loading) {

        loading.style.display = "flex";

    }

    if (content) {

        content.style.display = "none";

    }

    if (error) {

        error.style.display = "none";

    }


    try {

        // Get API hero

        const apiHero =
            await findApiHero(hero.name);


        // No API result

        if (!apiHero) {

            throw new Error(
                "Hero not found in API"
            );

        }


        // Merge local + API

        const combinedHero =
            mergeHeroData(hero, apiHero);


        // Render API information

        renderApiInformation(combinedHero);


        // Hide loading

        if (loading) {

            loading.style.display = "none";

        }

        if (content) {

            content.style.display = "grid";

        }

    }

    catch (err) {

        console.error(
            "API profile error:",
            err
        );


        if (loading) {

            loading.style.display = "none";

        }

        if (content) {

            content.style.display = "none";

        }

        if (error) {

            error.style.display = "flex";

        }

    }

}


// =====================================================
// RENDER API INFORMATION
// =====================================================

function renderApiInformation(heroData) {

    const bio =
        heroData.biography || {};

    const appearance =
        heroData.appearance || {};

    const work =
        heroData.work || {};

    const connections =
        heroData.connections || {};


    // Biography

    setApiText(
        "apiFullName",
        bio["full-name"]
    );

    setApiText(
        "apiAlterEgos",
        bio["alter-egos"]
    );

    setApiText(
        "apiAliases",
        formatArray(bio.aliases)
    );

    setApiText(
        "apiBirthplace",
        bio["place-of-birth"]
    );

    setApiText(
        "apiFirstAppearance",
        bio["first-appearance"]
    );

    setApiText(
        "apiPublisher",
        bio.publisher
    );

    setApiText(
        "apiAlignment",
        bio.alignment
    );


    // Appearance

    setApiText(
        "apiGender",
        appearance.gender
    );

    setApiText(
        "apiRace",
        appearance.race
    );

    setApiText(
        "apiHeight",
        formatArray(appearance.height)
    );

    setApiText(
        "apiWeight",
        formatArray(appearance.weight)
    );

    setApiText(
        "apiEyes",
        appearance["eye-color"]
    );

    setApiText(
        "apiHair",
        appearance["hair-color"]
    );


    // Work

    setApiText(
        "apiOccupation",
        work.occupation
    );

    setApiText(
        "apiBase",
        work.base
    );


    // Connections

    setApiText(
        "apiGroups",
        connections["group-affiliation"]
    );

    setApiText(
        "apiRelatives",
        connections.relatives
    );

}


// =====================================================
// SAFE TEXT UPDATE
// =====================================================

function setApiText(id, value) {

    const element =
        document.getElementById(id);


    if (!element) {

        return;

    }


    if (
        !value ||
        value === "-" ||
        value === "null"
    ) {

        element.textContent =
            "Unknown";

        return;

    }


    element.textContent =
        value;

}


// =====================================================
// START API
// =====================================================

loadApiInformation(hero.name);