
const api_url = "https://countries.dev/countries";

const country_name = document.querySelector("#country-name");
const country_flag = document.querySelector("#country-flag");
const native_name = document.querySelector("#native-name");
const population = document.querySelector("#population");
const region = document.querySelector("#region");
const subregion = document.querySelector("#subregion");
const capital = document.querySelector("#capital");
const domain = document.querySelector("#domain");
const currencies = document.querySelector("#currencies");
const languages = document.querySelector("#languages");
const borders = document.querySelector("#borders");

const loading = document.querySelector("#loading");
const error = document.querySelector("#error");
const country_details = document.querySelector("#country-details");

const url_params = new URLSearchParams(window.location.search);
const search_name = url_params.get("q");

async function fetch_country() {

    try {

        loading.style.display = "block";

        const response = await axios.get(api_url);

        const data = response.data;

        const country = data.find(element =>
            element.name.toLowerCase() === search_name?.toLowerCase()
        );

        if (!country) {
            error.textContent = "Country not found.";
            return;
        }

        country_name.textContent = country.name;

        country_flag.src = country.flags?.svg || "";
        country_flag.alt = country.name + " flag";

        native_name.textContent = country.nativeName || "N/A";

        population.textContent = country.population?.toLocaleString("en-IN") || "N/A";

        region.textContent = country.region || "N/A";

        subregion.textContent = country.subregion || "N/A";

        capital.textContent = country.capital || "N/A";

        domain.textContent = country.topLevelDomain?.join(", ") || "N/A";

        currencies.textContent = country.currencies?.map(element =>
            element.name
        ).join(", ") || "N/A";

        languages.textContent = country.languages?.map(element =>
            element.name
        ).join(", ") || "N/A";

        const border_countries = country.borders || [];

        border_countries.forEach(code => {

            const border_country = data.find(element =>
                element.alpha3Code === code
            );

            if (border_country) {

                const border_button = document.createElement("a");

                border_button.href = `./country_page.html?q=${encodeURIComponent(border_country.name)}`;

                border_button.textContent = border_country.name;

                border_button.className = "bg-slate-800 px-5 py-2 rounded shadow text-sm hover:bg-slate-700";

                borders.appendChild(border_button);

            }

        });

        if (border_countries.length === 0) {
            borders.textContent = "No bordering countries";
        }

        country_details.classList.remove("hidden");

    } catch (err) {

        console.error(err);

        error.textContent = "Unable to load country details.";

    } finally {

        loading.style.display = "none";

    }

}

fetch_country();
