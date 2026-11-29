
const api_url = "https://countries.dev/countries";

const filters = document.querySelector("#region-filter");
const country_card = document.querySelector("#country-card");
const search_input = document.querySelector("#search-input");
const load_content = document.querySelector("#load-more");
const loading = document.querySelector("#loading");
const err = document.querySelector("#err");

let country_data = [];
let filtered_data = [];

let current_index = 0;
const limit = 12;

async function filter(type) {

    let matched = country_data;

    if (type !== "all") {
        matched = matched.filter(ele =>
            ele.region?.toLowerCase() === type.toLowerCase()
        );
    }

    const search_value = search_input.value.trim().toLowerCase();

    if (search_value !== "") {
        matched = matched.filter(ele =>
            ele.name.toLowerCase().includes(search_value)
        );
    }

    filtered_data = matched;

    country_card.innerHTML = "";

    current_index = 0;

    homepage_batch();
}

function search_country() {
    filter(filters.value);
}

search_input.addEventListener("input", () => {
    search_country();
});

filters.addEventListener("change", () => {
    filter(filters.value);
});

load_content.addEventListener("click", () => {
    homepage_batch();
});

async function fetch_data() {

    try {

        loading.classList.remove("hidden");
        err.textContent = "";

        const response = await axios.get(api_url);

        const data = response.data;

        console.log(data);

        country_data = data;

        filter("all");

    } catch (error) {

        console.error("API Error:", error);

        err.textContent = "Unable to load countries.";

    } finally {

        loading.classList.add("hidden");

    }
}

function homepage_batch() {

    const batch = filtered_data.slice(
        current_index,
        current_index + limit
    );

    batch.forEach((element) => {

        card_layout(
            element.name,
            element.flags?.svg,
            element

        );

    });

    current_index += batch.length;

    if (current_index >= filtered_data.length) {

        load_content.style.display = "none";

    } else {

        load_content.style.display = "inline-block";

    }
}

function card_layout(name,image,country) {

    const card = document.createElement("div");

    card.className = "card card-hover";

    card.innerHTML = `
    <a href="./modules/country_page.html?q=${name}"style="cursor: pointer" >
            <img
                src="${image || ""}"
                alt="${name} flag"
                class="country-flag"
            >
            </a>

        <div class="mt-4">

            <h2 class="text-xl font-bold text-heading">
                ${name}
            </h2>

            <p class="mt-2">
                <strong>Capital:</strong>
                ${country?.capital || "N/A"}
            </p>

            <p class="mt-2">
                <strong>Region:</strong>
                ${country.region || "N/A"}
            </p>

            <p class="mt-2">
                <strong>Population:</strong>
                ${country.population || "N/A"}
            </p>

            <p class="mt-2">
                <strong>Languages:</strong>
                ${country.languages?.map(language => language.name).join(", ") || "N/A"}
            </p>

        </div>
    `;

    country_card.appendChild(card);
}

fetch_data();
