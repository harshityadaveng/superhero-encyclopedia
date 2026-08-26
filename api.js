const API_URL = "https://akabab.github.io/superhero-api/api/all.json";

async function loadApiInformation(heroName) {

    const loading = document.getElementById("apiLoading");
    const content = document.getElementById("apiContent");
    const errorBox = document.getElementById("apiError");

    try {

        if (loading) loading.style.display = "flex";
        if (content) content.style.display = "none";
        if (errorBox) errorBox.style.display = "none";

        console.log("Searching API for:", heroName);

        const response = await fetch(API_URL);

        console.log("API response:", response.status);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const heroes = await response.json();

        const hero = heroes.find(item =>
            item.name.toLowerCase() === heroName.toLowerCase()
        );

        console.log("Found hero:", hero);

        if (!hero) {
            throw new Error("Hero not found");
        }

        const bio = hero.biography || {};
        const appearance = hero.appearance || {};
        const work = hero.work || {};
        const connections = hero.connections || {};
        const stats = hero.powerstats || {};

        // Biography
        setText("apiFullName", bio["full-name"]);
        setText("apiAlterEgos", bio["alter-egos"]);
        setText("apiAliases", bio.aliases);
        setText("apiBirthplace", bio["place-of-birth"]);
        setText("apiFirstAppearance", bio["first-appearance"]);
        setText("apiPublisher", bio.publisher);
        setText("apiAlignment", bio.alignment);

        // Appearance
        setText("apiGender", appearance.gender);
        setText("apiRace", appearance.race);
        setText("apiHeight", appearance.height);
        setText("apiWeight", appearance.weight);
        setText("apiEyes", appearance["eye-color"]);
        setText("apiHair", appearance["hair-color"]);

        // Powerstats
        setText("apiApiStrength", stats.strength);
        setText("apiApiSpeed", stats.speed);
        setText("apiApiIntelligence", stats.intelligence);
        setText("apiApiDurability", stats.durability);
        setText("apiApiCombat", stats.combat);
        setText("apiPower", stats.power);

        // Work
        setText("apiOccupation", work.occupation);
        setText("apiBase", work.base);

        // Connections
        setText(
            "apiGroups",
            connections["group-affiliation"]
        );

        setText(
            "apiRelatives",
            connections.relatives
        );

        if (loading) loading.style.display = "none";
        if (content) content.style.display = "grid";

        console.log("✅ API information loaded!");

    } catch (error) {

        console.error("❌ API ERROR:", error);

        if (loading) loading.style.display = "none";

        if (content) content.style.display = "none";

        if (errorBox) {
            errorBox.style.display = "flex";

            errorBox.innerHTML = `
                <p>
                    Unable to load additional information.
                </p>
            `;
        }
    }
}


function setText(id, value) {

    const element = document.getElementById(id);

    if (!element) {
        console.warn("Element not found:", id);
        return;
    }

    if (
        value === undefined ||
        value === null ||
        value === "" ||
        value === "-"
    ) {
        element.textContent = "Not available";
        return;
    }

    if (Array.isArray(value)) {
        element.textContent = value.join(", ");
    } else {
        element.textContent = value;
    }
}