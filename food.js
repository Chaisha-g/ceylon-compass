/* ==========================================
   CEYLON COMPASS — LOCAL FOOD
========================================== */

const localDishes = [

  {
    id: "kottu",
    name: "Kottu Roti",
    category: "street",
    image: "images/kottu.jpg",
    description: "Chopped flatbread stir-fried with vegetables, spices, eggs or meat. A favorite Sri Lankan street food.",
    ingredients: "Godamba roti, vegetables, spices, eggs or meat",
    spice: "Medium to hot",
    dietary: "Vegetarian options available"
  },

  {
    id: "hoppers",
    name: "Hoppers (Appa)",
    category: "breakfast",
    image: "images/hoppers.jpg",
    description: "Crispy bowl-shaped pancakes with a soft center, often served with an egg or spicy sambol.",
    ingredients: "Rice flour, coconut milk, yeast",
    spice: "Mild",
    dietary: "Plain hoppers are typically plant-based"
  },

  {
    id: "string-hoppers",
    name: "String Hoppers",
    category: "breakfast",
    image: "images/string-hoppers.jpg",
    description: "Delicate steamed rice flour noodles served with coconut sambol and traditional curries.",
    ingredients: "Rice flour, water, salt",
    spice: "Depends on accompaniments",
    dietary: "Typically plant-based"
  },

  {
    id: "rice-curry",
    name: "Rice and Curry",
    category: "main",
    image: "images/rice-curry.jpg",
    description: "Sri Lanka's signature meal featuring rice with a colorful selection of vegetable, meat or fish curries.",
    ingredients: "Rice, coconut milk, vegetables, spices",
    spice: "Medium to hot",
    dietary: "Vegetarian options available"
  },

  {
    id: "lamprais",
    name: "Lamprais",
    category: "main",
    image: "images/lamprais.jpg",
    description: "A Dutch Burgher-inspired meal of seasoned rice and accompaniments wrapped and baked in a banana leaf.",
    ingredients: "Rice, meat, spices, banana leaf",
    spice: "Medium",
    dietary: "Traditionally contains meat"
  },

  {
    id: "pol-roti",
    name: "Pol Roti",
    category: "breakfast",
    image: "images/pol-roti.jpg",
    description: "Traditional coconut flatbread enjoyed with spicy sambol, curry or a cup of Ceylon tea.",
    ingredients: "Wheat flour, grated coconut, salt",
    spice: "Mild",
    dietary: "Typically plant-based; contains wheat"
  },

  {
    id: "kiribath",
    name: "Kiribath",
    category: "breakfast",
    image: "images/kiribath.jpg",
    description: "Creamy coconut milk rice traditionally served during celebrations and special occasions.",
    ingredients: "Rice, coconut milk, salt",
    spice: "Mild",
    dietary: "Typically plant-based"
  },

  {
    id: "ambul-thiyal",
    name: "Fish Ambul Thiyal",
    category: "main",
    image: "images/ambul-thiyal.jpg",
    description: "A traditional southern Sri Lankan sour fish curry flavored with goraka and aromatic spices.",
    ingredients: "Fish, goraka, black pepper, spices",
    spice: "Medium to hot",
    dietary: "Contains fish"
  },

  {
    id: "isso-wade",
    name: "Isso Wade",
    category: "street",
    image: "images/isso-wade.jpg",
    description: "Crunchy lentil fritters topped with prawns, commonly enjoyed along the coast.",
    ingredients: "Lentils, prawns, chili, spices",
    spice: "Medium",
    dietary: "Contains shellfish"
  },

  {
    id: "watalappam",
    name: "Watalappam",
    category: "dessert",
    image: "images/watalappam.jpg",
    description: "A rich steamed custard made with coconut milk, jaggery and fragrant spices.",
    ingredients: "Coconut milk, eggs, jaggery, cardamom",
    spice: "Sweet",
    dietary: "Contains eggs"
  },

  {
    id: "kokis",
    name: "Kokis",
    category: "dessert",
    image: "images/kokis.jpg",
    description: "A crispy decorative snack traditionally prepared during the Sinhala and Tamil New Year.",
    ingredients: "Rice flour, coconut milk, turmeric",
    spice: "Mild",
    dietary: "Ingredients vary by recipe"
  },

  {
    id: "king-coconut",
    name: "King Coconut",
    category: "drinks",
    image: "images/king-coconut.jpg",
    description: "Refreshing natural coconut water served straight from Sri Lanka's distinctive orange coconut.",
    ingredients: "King coconut water",
    spice: "None",
    dietary: "Plant-based"
  }

];


const foodGrid = document.getElementById("food-grid");

const foodSearch = document.getElementById("food-search");

const foodCategory = document.getElementById("food-category");

const restaurantDish = document.getElementById("restaurant-dish");

const restaurantLocation = document.getElementById("restaurant-location");

const restaurantGrid = document.getElementById("restaurant-grid");

const restaurantStatus = document.getElementById("restaurant-status");

const dishSearchLink = document.getElementById("dish-search-link");


/* FOOD SEARCH AND FILTERS */

function renderFood() {

  const search = foodSearch.value.trim().toLowerCase();

  const category = foodCategory.value;

  const filtered = localDishes.filter(dish => {

    const matchesSearch = `
      ${dish.name}
      ${dish.description}
      ${dish.ingredients}
      ${dish.dietary}
    `.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || dish.category === category;

    return matchesSearch && matchesCategory;

  });

  if (!filtered.length) {

    foodGrid.innerHTML = `
      <div class="stays-empty">
        No dishes match your search.
      </div>
    `;

    return;

  }

  foodGrid.innerHTML = filtered.map(dish => `

    <article class="food-card">

      <img src="${dish.image}"
           alt="${dish.name}"
           loading="lazy">

      <div class="food-card-content">

        <span class="food-tag">${dish.category}</span>

        <h3>${dish.name}</h3>

        <p>${dish.description}</p>

        <div class="food-details">

          <p><strong>Ingredients:</strong> ${dish.ingredients}</p>

          <p><strong>Spice level:</strong> ${dish.spice}</p>

          <p><strong>Dietary notes:</strong> ${dish.dietary}</p>

        </div>

        <button class="food-find"
                data-dish="${dish.id}">
          Find restaurants →
        </button>

      </div>

    </article>

  `).join("");

}


foodSearch.addEventListener("input", renderFood);

foodCategory.addEventListener("change", renderFood);


restaurantDish.innerHTML = localDishes.map(dish => `
  <option value="${dish.id}">
    ${dish.name}
  </option>
`).join("");


foodGrid.addEventListener("click", event => {

  const button = event.target.closest("[data-dish]");

  if (!button) return;

  restaurantDish.value = button.dataset.dish;

  document.getElementById("restaurants").scrollIntoView({
    behavior: "smooth"
  });

});


/* ==========================================
   RESTAURANT FINDER
========================================== */

const FOOD_GEOAPIFY_KEY = "38db57cc5c7c41408d833dfb4e78b15e";


const restaurantCities = {

  "ella": {
    name: "Ella",
    lat: 6.8667,
    lon: 81.0466
  },

  "sigiriya": {
    name: "Sigiriya",
    lat: 7.9570,
    lon: 80.7603
  },

  "mirissa": {
    name: "Mirissa",
    lat: 5.9483,
    lon: 80.4716
  },

  "kandy": {
    name: "Kandy",
    lat: 7.2906,
    lon: 80.6337
  },

  "galle": {
    name: "Galle",
    lat: 6.0535,
    lon: 80.2210
  },

  "nuwara-eliya": {
    name: "Nuwara Eliya",
    lat: 6.9497,
    lon: 80.7891
  },

  "colombo": {
    name: "Colombo",
    lat: 6.9271,
    lon: 79.8612
  }

};


/* INTERACTIVE MAP */

const restaurantMap = L.map("restaurant-map").setView(
  [7.8731, 80.7718], 7
);


L.tileLayer(
  "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19
  }
).addTo(restaurantMap);


const restaurantMarkers = L.layerGroup().addTo(restaurantMap);

let restaurantRequest = 0;


function foodEscape(value) {

  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);

}


/* FETCH RESTAURANTS */

async function loadRestaurants() {

  const request = ++restaurantRequest;

  const city = restaurantCities[restaurantLocation.value];

  const dish = localDishes.find(
    item => item.id === restaurantDish.value
  );

  if (!city || !dish) return;

  restaurantStatus.textContent =
    `Searching for restaurants near ${city.name}...`;

  restaurantGrid.innerHTML = "";

  restaurantMarkers.clearLayers();

  restaurantMap.setView([city.lat, city.lon], 13);


  const dishQuery = encodeURIComponent(
    `${dish.name} restaurants in ${city.name} Sri Lanka`
  );

  dishSearchLink.innerHTML = `

    <a class="food-search-link"
       href="https://www.google.com/maps/search/?api=1&query=${dishQuery}"
       target="_blank"
       rel="noopener noreferrer">

       Search specifically for ${foodEscape(dish.name)} in ${foodEscape(city.name)} ↗

    </a>

  `;


  const url = new URL(
    "https://api.geoapify.com/v2/places"
  );

  url.search = new URLSearchParams({

    categories: "catering.restaurant",

    filter: `circle:${city.lon},${city.lat},8000`,

    bias: `proximity:${city.lon},${city.lat}`,

    limit: "18",

    apiKey: FOOD_GEOAPIFY_KEY

  }).toString();


  try {

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Restaurant request failed");
    }

    const data = await response.json();

    if (request !== restaurantRequest) return;

    const restaurants = (data.features || [])
      .map(feature => feature.properties)
      .filter(place =>
        place.name &&
        Number.isFinite(place.lat) &&
        Number.isFinite(place.lon)
      );


    if (!restaurants.length) {

      restaurantStatus.textContent =
        "No restaurants were found. Try another destination.";

      return;

    }


    restaurantStatus.textContent =
      `${restaurants.length} nearby restaurants found in ${city.name}. Check their menus for ${dish.name}.`;


    restaurantGrid.innerHTML = restaurants.map(place => {

      const menuQuery = encodeURIComponent(
        `${place.name} ${city.name} ${dish.name} menu`
      );

      const directions = encodeURIComponent(
        `${place.lat},${place.lon}`
      );

      return `

        <article class="restaurant-card">

          <span class="restaurant-icon">🍴</span>

          <h3>${foodEscape(place.name)}</h3>

          <p>${foodEscape(place.formatted || city.name)}</p>

          <div class="hotel-external-links">

            <a href="https://www.google.com/search?q=${menuQuery}"
               target="_blank"
               rel="noopener noreferrer">

               Check menu for ${foodEscape(dish.name)} ↗

            </a>

            <a href="https://www.google.com/maps/dir/?api=1&destination=${directions}"
               target="_blank"
               rel="noopener noreferrer">

               Get directions ↗

            </a>

          </div>

        </article>

      `;

    }).join("");


    const bounds = [];

    restaurants.forEach(place => {

      L.marker([place.lat, place.lon])

        .bindPopup(
          `<strong>${foodEscape(place.name)}</strong><br>
           ${foodEscape(place.formatted || city.name)}`
        )

        .addTo(restaurantMarkers);

      bounds.push([place.lat, place.lon]);

    });


    if (bounds.length) {

      restaurantMap.fitBounds(bounds, {
        padding: [35, 35],
        maxZoom: 15
      });

    }


  } catch (error) {

    if (request !== restaurantRequest) return;

    console.error("Restaurant API error:", error);

    restaurantStatus.textContent =
      "Unable to load restaurants. Please try again.";

  }

}


document.getElementById("find-restaurants")
  .addEventListener("click", loadRestaurants);


renderFood();