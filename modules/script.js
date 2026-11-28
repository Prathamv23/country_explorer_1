const r_filter = document.querySelector("#region-filter");
const country_card = document.querySelector("#country-card");
const api_url = "https://api.restcountries.com/countries/v5"
const api_key = "rc_live_010c0df9fd884797bf3f7d73f07f441a";


async function fetch_data() {

    const params = {
        limit : 12,
        offset : 0,
        pretty : 1
    }
    const response = await axios.get(api_url,{
        params: params,
        headers:{ 'Authorization': `Bearer ${api_key}`}
    });

    const data = response.data.data;

    console.log(data);

    data.objects.forEach((country) => {
            card_layout(
                country.names.common,
                country.flag.url_svg,
                country
            );
        });
}

function card_layout(name, image, country) {

    const card = document.createElement("div");

    card.className = "card card-hover";

    card.innerHTML = `
        <a href="./modules/country-page/country_page.html?q=${encodeURIComponent(name)}">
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
                ${country.capitals?.[0]?.name || "N/A"}
            </p>

            <p class="mt-2">
                <strong>Region:</strong>
                ${country.region || "N/A"}
            </p>

        </div>
    `;

    country_card.appendChild(card);
}

fetch_data();

