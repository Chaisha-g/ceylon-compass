/* ==================================================
   CEYLON COMPASS — MAIN JAVASCRIPT

   01. Destination data
   02. Activity data
   03. Application state
   04. Utility functions
   05. Mobile navigation
   06. Destination search and filtering
   07. Saved destinations
   08. Activity management
   09. Live weather API
   10. Hotel API and interactive map
   11. Saved accommodations
   12. Trip planner
   13. Dynamic budget calculations
   14. Account navigation
   15. Application initialization
================================================== */


/* ==================================================
   01. DESTINATION DATA
================================================== */

const destinations = [
  {
    id: "ella",
    name: "Ella",
    region: "Uva Province",
    type: "nature",
    tag: "HIGHLAND ESCAPE",
    activity: "Hiking & scenic train rides",
    description: "Wander through misty hills, lush tea estates, and unforgettable mountain views.",
    image: "images/ella.jpg"
  },
  {
    id: "sigiriya",
    name: "Sigiriya",
    region: "Central Province",
    type: "culture",
    tag: "ANCIENT WONDER",
    activity: "Rock fortress & heritage",
    description: "Climb the iconic ancient rock fortress and discover centuries of island history.",
    image: "images/sigiriya.jpeg"
  },
  {
    id: "mirissa",
    name: "Mirissa",
    region: "Southern Province",
    type: "beach",
    tag: "COASTAL PARADISE",
    activity: "Beaches & whale watching",
    description: "Chase golden sunsets, turquoise waves, and laid-back days by the ocean.",
    image: "images/mirissa.jpg"
  },
  {
    id: "kandy",
    name: "Kandy",
    region: "Central Province",
    type: "culture",
    tag: "CULTURAL HEART",
    activity: "Temples & cultural tours",
    description: "Experience a vibrant hill city surrounded by forests, lakes, and living traditions.",
    image: "images/kandy.jpg"
  },
  {
    id: "galle",
    name: "Galle",
    region: "Southern Province",
    type: "beach",
    tag: "SEASIDE HERITAGE",
    activity: "Fort walks & coastal cafés",
    description: "Explore historic fort streets, ocean views, and the charm of the southern coast.",
    image: "images/galle.jpg"
  },
  {
    id: "nuwara-eliya",
    name: "Nuwara Eliya",
    region: "Central Province",
    type: "nature",
    tag: "TEA COUNTRY",
    activity: "Tea estates & cool weather",
    description: "Slow down among rolling tea plantations, waterfalls, and cool mountain air.",
    image: "images/nuwaraeliya.jpg"
  }
];


/* ==================================================
   02. DESTINATION ACTIVITIES

   Each activity has a unique ID and an estimated
   cost in USD per person.

   Prices are illustrative planning assumptions,
   not verified admission fees or live quotations.

   Users can customize these prices in My Adventure.
================================================== */

const destinationActivities = {

  ella: [
    {
      id: "nine-arch-bridge",
      name: "Nine Arch Bridge",
      description: "Visit the iconic railway bridge surrounded by lush green hills.",
      cost: 0
    },
    {
      id: "little-adams-peak",
      name: "Little Adam's Peak",
      description: "Enjoy a scenic hike with panoramic mountain views.",
      cost: 0
    },
    {
      id: "ravana-falls",
      name: "Ravana Falls",
      description: "Discover one of Sri Lanka's most famous waterfalls.",
      cost: 0
    },
    {
      id: "ella-rock",
      name: "Ella Rock",
      description: "Experience an adventurous hike through forests and tea plantations.",
      cost: 0
    }
  ],

  sigiriya: [
    {
      id: "sigiriya-lion-rock",
      name: "Sigiriya Lion Rock",
      description: "Climb the ancient rock fortress and explore its royal history.",
      cost: 35
    },
    {
      id: "pidurangala-rock",
      name: "Pidurangala Rock",
      description: "Watch the sunrise with spectacular views of Sigiriya.",
      cost: 5
    },
    {
      id: "minneriya-national-park",
      name: "Minneriya National Park",
      description: "Experience a wildlife safari and observe wild elephants.",
      cost: 75
    },
    {
      id: "sigiriya-village-tour",
      name: "Sigiriya Village Tour",
      description: "Discover traditional village life and local cooking.",
      cost: 25
    }
  ],

  mirissa: [
    {
      id: "whale-watching",
      name: "Whale Watching",
      description: "Join a seasonal ocean excursion to spot whales and dolphins.",
      cost: 50
    },
    {
      id: "coconut-tree-hill",
      name: "Coconut Tree Hill",
      description: "Visit a famous coastal viewpoint surrounded by coconut palms.",
      cost: 0
    },
    {
      id: "mirissa-beach",
      name: "Mirissa Beach",
      description: "Relax on the golden beach or enjoy surfing.",
      cost: 0
    },
    {
      id: "secret-beach",
      name: "Secret Beach",
      description: "Discover a peaceful coastal hideaway.",
      cost: 0
    }
  ],

  kandy: [
    {
      id: "tooth-relic-temple",
      name: "Temple of the Sacred Tooth Relic",
      description: "Explore one of Sri Lanka's most significant Buddhist temples.",
      cost: 10
    },
    {
      id: "royal-botanical-gardens",
      name: "Royal Botanical Gardens",
      description: "Walk through beautiful gardens featuring tropical plants.",
      cost: 15
    },
    {
      id: "kandy-lake",
      name: "Kandy Lake",
      description: "Enjoy a peaceful walk around the historic city lake.",
      cost: 0
    },
    {
      id: "kandyan-cultural-dance",
      name: "Kandyan Cultural Dance",
      description: "Experience traditional Sri Lankan music and dance.",
      cost: 10
    }
  ],

  galle: [
    {
      id: "galle-fort",
      name: "Galle Fort",
      description: "Explore historic streets, colonial architecture and ocean views.",
      cost: 0
    },
    {
      id: "galle-lighthouse",
      name: "Galle Lighthouse",
      description: "Visit the iconic lighthouse overlooking the Indian Ocean.",
      cost: 0
    },
    {
      id: "unawatuna-beach",
      name: "Unawatuna Beach",
      description: "Enjoy swimming, relaxing and coastal dining.",
      cost: 0
    },
    {
      id: "national-maritime-museum",
      name: "National Maritime Museum",
      description: "Discover Sri Lanka's maritime history and heritage.",
      cost: 5
    }
  ],

  "nuwara-eliya": [
    {
      id: "gregory-lake",
      name: "Gregory Lake",
      description: "Enjoy lakeside walks, boating and mountain scenery.",
      cost: 5
    },
    {
      id: "pedro-tea-estate",
      name: "Pedro Tea Estate",
      description: "Learn about Sri Lanka's world-famous tea production.",
      cost: 10
    },
    {
      id: "horton-plains",
      name: "Horton Plains National Park",
      description: "Explore highland landscapes and the famous World's End viewpoint.",
      cost: 40
    },
    {
      id: "lovers-leap-waterfall",
      name: "Lover's Leap Waterfall",
      description: "Discover a beautiful waterfall surrounded by tea plantations.",
      cost: 0
    }
  ]

};


/* ==================================================
   03. APPLICATION STATE & STORAGE KEYS
================================================== */

// Browser storage keys for guest users.

const STORAGE_KEY = "ceylon-compass-saved-v1";
const HOTEL_KEY = "ceylon-real-hotels";
const TRIP_KEY = "ceylon-compass-trip";
const ACTIVITY_KEY = "ceylon-compass-activities";
const TRAVELER_KEY = "ceylon-compass-budget-travelers";

// Arrays containing the user's saved collection.

let saved = [];
let favoriteHotels = [];
let savedActivities = [];

// Authentication and cloud storage state.

let currentUser = null;
let cloudReady = false;
let cloudBusy = false;
let cloudTrip = null;

// Default traveler count when no trip exists.

let budgetTravelers = 1;


/* ==================================================
   04. GENERAL UTILITY FUNCTIONS
================================================== */

// Retrieve JSON data from browser storage.

function readStorage(key, fallback) {

  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }

}

// Convert JavaScript data into JSON and save it.

function writeStorage(key, value) {

  try {

    localStorage.setItem(key, JSON.stringify(value));
    return true;

  } catch {

    notify("Could not save to this browser.");
    return false;

  }

}

// Escape external text before inserting it into HTML.

function escapeHTML(value) {

  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

}

// Format numerical values as US dollars.

function formatMoney(amount) {

  return Number(amount).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0
  });

}

// Display temporary toast notifications.

const toast = document.getElementById("toast");

let toastTimer;

function notify(message) {

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {

    toast.classList.remove("show");

  }, 2600);

}

// Prevent overlapping database operations.

function canUpdateCollection() {

  if (!cloudReady) {

    notify("Your collection is not ready. Try refreshing the page.");
    return false;

  }

  if (cloudBusy) {

    notify("Please wait for the current update.");
    return false;

  }

  return true;

}

// Display the combined number of saved items.

function updateNavigationCount() {

  const counter = document.getElementById("nav-count");

  if (counter) {

    counter.textContent =
      saved.length +
      favoriteHotels.length +
      savedActivities.length;

  }

}

// Create a Google Maps search link for an activity.

function activityMapLink(activity) {

  return "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      activity.name + " " +
      (activity.destination || "") +
      " Sri Lanka"
    );

}


/* ==================================================
   05. MOBILE NAVIGATION
================================================== */

const menu = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");

if (menu && links) {

  menu.addEventListener("click", () => {

    const open = links.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(open));

  });

  links.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      links.classList.remove("open");

      menu.setAttribute("aria-expanded", "false");

    });

  });

}


/* ==================================================
   06. DESTINATION SEARCH & FILTERING
================================================== */

let activeFilter = "all";

const grid = document.getElementById("destination-grid");
const search = document.getElementById("search");

// Check whether an activity has already been saved.

function isActivitySaved(id) {

  return savedActivities.some(activity => activity.id === id);

}

// Generate the expandable activities section
// inside each destination card.

function activityPanelHTML(destination, isOpen) {

  const activities = destinationActivities[destination.id] || [];

  if (!activities.length) return "";

  return `
    <details class="activities-panel" ${isOpen ? "open" : ""}>

      <summary>Explore things to do ↓</summary>

      <div class="activities-content">

        ${activities.map(activity => {

          const savedActivity = savedActivities.find(
            item => item.id === activity.id
          );

          const isSaved = Boolean(savedActivity);

          const cost = savedActivity
            ? savedActivity.cost
            : activity.cost;

          return `
            <div class="activity-item">

              <h4>${escapeHTML(activity.name)}</h4>

              <p>${escapeHTML(activity.description)}</p>

              <div class="activity-price">
                ${formatMoney(cost)} / person
              </div>

              <small class="activity-estimate">
                Planning estimate
              </small>

              <div class="activity-actions">

                <a
                  href="${activityMapLink({
                    ...activity,
                    destination: destination.name
                  })}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View location ↗
                </a>

                <button
                  type="button"
                  class="activity-save ${isSaved ? "saved" : ""}"
                  data-activity-id="${activity.id}"
                  aria-pressed="${isSaved}"
                >
                  ${isSaved ? "✓ Saved" : "+ Save activity"}
                </button>

              </div>

            </div>
          `;

        }).join("")}

      </div>

    </details>
  `;

}

// Generate destination cards based on the
// selected category and search query.

function renderDestinations() {

  if (!grid || !search) return;

  // Remember which activity panels are expanded.

  const openPanels = Array.from(
    grid.querySelectorAll(".activities-panel[open]")
  ).map(panel =>
    panel.closest(".destination-card")?.dataset.destination
  );

  const query = search.value.trim().toLowerCase();

  const visible = destinations.filter(destination =>
    (activeFilter === "all" ||
      destination.type === activeFilter) &&
    [
      destination.name,
      destination.region,
      destination.activity,
      destination.description
    ].join(" ").toLowerCase().includes(query)
  );

  const emptyResults = document.getElementById("empty-results");

  if (emptyResults) {

    emptyResults.classList.toggle(
      "hidden",
      visible.length > 0
    );

  }

  grid.innerHTML = visible.map(destination => {

    const isSaved = saved.includes(destination.id);

    return `
      <article
        class="destination-card"
        data-destination="${destination.id}"
      >

        <div class="card-photo">

          <img
            src="${destination.image}"
            alt="Scenic travel inspiration for ${destination.name}"
            loading="lazy"
          >

          <span class="card-tag">
            ${destination.tag}
          </span>

        </div>

        <div class="card-body">

          <div class="card-meta">
            📍 ${destination.region.toUpperCase()}
          </div>

          <h3>${destination.name}</h3>

          <p>${destination.description}</p>

          <div class="card-bottom">

            <small>${destination.activity}</small>

            <button
              type="button"
              class="save-button ${isSaved ? "saved" : ""}"
              data-destination-id="${destination.id}"
              aria-pressed="${isSaved}"
            >
              ${isSaved ? "✓ Saved" : "+ Save place"}
            </button>

          </div>

          ${activityPanelHTML(
            destination,
            openPanels.includes(destination.id)
          )}

        </div>

      </article>
    `;

  }).join("");

}

// Destination search and button event listeners.

if (grid && search) {

  search.addEventListener("input", renderDestinations);

  grid.addEventListener("click", event => {

    const destinationButton =
      event.target.closest("[data-destination-id]");

    const activityButton =
      event.target.closest("[data-activity-id]");

    if (destinationButton) {

      toggleSaved(destinationButton.dataset.destinationId);

    }

    if (activityButton) {

      toggleActivity(activityButton.dataset.activityId);

    }

  });

  document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", () => {

      activeFilter = button.dataset.filter;

      document.querySelectorAll(".filter").forEach(item => {

        const active = item === button;

        item.classList.toggle("active", active);

        item.setAttribute("aria-pressed", String(active));

      });

      renderDestinations();

    });

  });

}


/* ==================================================
   07. SAVED DESTINATIONS
================================================== */

// Save or remove a destination.

async function toggleSaved(id) {

  if (!canUpdateCollection()) return;

  const place = destinations.find(
    destination => destination.id === id
  );

  if (!place) return;

  const alreadySaved = saved.includes(id);

  cloudBusy = true;

  try {

    const updatedSaved = alreadySaved
      ? saved.filter(item => item !== id)
      : [...saved, id];

    if (currentUser) {

      if (alreadySaved) {

        await cloudStorage.removeDestination(
          currentUser.id,
          id
        );

      } else {

        await cloudStorage.saveDestination(
          currentUser.id,
          id
        );

      }

    } else {

      if (!writeStorage(STORAGE_KEY, updatedSaved)) return;

    }

    saved = updatedSaved;

    updateNavigationCount();
    renderDestinations();
    renderSaved();

    notify(
      alreadySaved
        ? `${place.name} removed from your adventure.`
        : `${place.name} added to your adventure!`
    );

  } catch (error) {

    console.error("Destination save error:", error);

    notify("Unable to update your saved destinations.");

  } finally {

    cloudBusy = false;

  }

}

// Display saved destinations in My Adventure.

function renderSaved() {

  const list = document.getElementById("saved-list");
  const count = document.getElementById("saved-count");
  const clearButton = document.getElementById("clear-saved");

  if (!list) return;

  if (count) count.textContent = saved.length;

  if (clearButton) {

    clearButton.classList.toggle(
      "hidden",
      saved.length === 0
    );

  }

  if (!saved.length) {

    list.innerHTML = `
      <div class="saved-empty">
        Your adventure begins here!
        Explore destinations and save your favorite places.
      </div>
    `;

    return;

  }

  list.innerHTML = saved.map(id => {

    const destination = destinations.find(
      item => item.id === id
    );

    if (!destination) return "";

    return `
      <article class="adventure-item">

        <img
          src="${destination.image}"
          alt="${destination.name}"
          loading="lazy"
        >

        <div class="adventure-item-content">

          <span class="card-meta">
            📍 ${destination.region}
          </span>

          <h3>${destination.name}</h3>

          <p>${destination.activity}</p>

          <button
            type="button"
            class="adventure-remove"
            data-remove-destination="${destination.id}"
          >
            Remove ✕
          </button>

        </div>

      </article>
    `;

  }).join("");

}

const savedList = document.getElementById("saved-list");

if (savedList) {

  savedList.addEventListener("click", event => {

    const button =
      event.target.closest("[data-remove-destination]");

    if (button) {

      toggleSaved(button.dataset.removeDestination);

    }

  });

}

// Clear the entire saved destination collection.

const clearSavedButton =
  document.getElementById("clear-saved");

if (clearSavedButton) {

  clearSavedButton.addEventListener("click", async () => {

    if (!canUpdateCollection()) return;

    if (!confirm("Clear all saved destinations?")) return;

    cloudBusy = true;

    try {

      if (currentUser) {

        await cloudStorage.clearDestinations(currentUser.id);

      } else {

        if (!writeStorage(STORAGE_KEY, [])) return;

      }

      saved = [];

      renderSaved();
      renderDestinations();
      updateNavigationCount();

      notify("Saved destinations cleared.");

    } catch (error) {

      console.error("Clear destinations error:", error);

      notify("Unable to clear saved destinations.");

    } finally {

      cloudBusy = false;

    }

  });

}


/* ==================================================
   08. ACTIVITY MANAGEMENT
================================================== */

// Find an activity in the destination activity dataset.

function findActivity(id) {

  for (const destination of destinations) {

    const activities =
      destinationActivities[destination.id] || [];

    const activity = activities.find(item => item.id === id);

    if (activity) {

      return {
        ...activity,
        destinationId: destination.id,
        destination: destination.name
      };

    }

  }

  return null;

}

// Refresh every section affected by activity changes.

function refreshActivityViews() {

  updateNavigationCount();
  renderDestinations();
  renderSavedActivities();
  renderSavedTrip();
  renderTravelBudget();

  const trip = getSavedTrip();

  if (plannerResult && trip) {

    plannerResult.innerHTML = tripSummaryHTML(trip);

  }

}

// Save or remove an activity.

async function toggleActivity(id) {

  if (!canUpdateCollection()) return;

  const activity = findActivity(id);

  const alreadySaved = isActivitySaved(id);

  if (!activity && !alreadySaved) return;

  cloudBusy = true;

  try {

    const updatedActivities = alreadySaved
      ? savedActivities.filter(item => item.id !== id)
      : [...savedActivities, activity];

    if (currentUser) {

      if (alreadySaved) {

        await cloudStorage.removeActivity(
          currentUser.id,
          id
        );

      } else {

        await cloudStorage.saveActivity(
          currentUser.id,
          activity
        );

      }

    } else {

      if (!writeStorage(ACTIVITY_KEY, updatedActivities)) {
        return;
      }

    }

    savedActivities = updatedActivities;

    refreshActivityViews();

    notify(
      alreadySaved
        ? "Activity removed from your adventure."
        : `${activity.name} added to your adventure!`
    );

  } catch (error) {

    console.error("Activity save error:", error);

    notify("Unable to update your saved activities.");

  } finally {

    cloudBusy = false;

  }

}

// Update the estimated cost of a saved activity.

async function updateActivityCost(id, value) {

  if (!canUpdateCollection()) return;

  const cost = Number(value);

  if (
    String(value).trim() === "" ||
    !Number.isFinite(cost) ||
    cost < 0 ||
    cost > 100000
  ) {

    notify("Please enter a valid non-negative activity cost.");

    renderSavedActivities();

    return;

  }

  const activity = savedActivities.find(
    item => item.id === id
  );

  if (!activity) return;

  const updatedActivity = {

    ...activity,
    cost: Math.round(cost * 100) / 100

  };

  const updatedActivities = savedActivities.map(item =>
    item.id === id ? updatedActivity : item
  );

  cloudBusy = true;

  try {

    if (currentUser) {

      await cloudStorage.saveActivity(
        currentUser.id,
        updatedActivity
      );

    } else {

      if (!writeStorage(ACTIVITY_KEY, updatedActivities)) {
        renderSavedActivities();
        return;
      }

    }

    savedActivities = updatedActivities;

    refreshActivityViews();

    notify("Activity cost and travel budget updated.");

  } catch (error) {

    console.error("Activity cost update error:", error);

    notify("Unable to update activity cost.");

    renderSavedActivities();

  } finally {

    cloudBusy = false;

  }

}

// Generate the saved activity cards.

function renderSavedActivities() {

  const list =
    document.getElementById("saved-activities-list");

  const count =
    document.getElementById("saved-activities-count");

  const clearButton =
    document.getElementById("clear-activities");

  if (count) count.textContent = savedActivities.length;

  if (!list) return;

  if (clearButton) {

    clearButton.classList.toggle(
      "hidden",
      savedActivities.length === 0
    );

  }

  if (!savedActivities.length) {

    list.innerHTML = `
      <div class="saved-empty">
        No saved activities yet.
        Explore destinations and add experiences
        to personalize your adventure.
      </div>
    `;

    return;

  }

  const travelers = getBudgetTravelerCount();

  list.innerHTML = savedActivities.map(activity => `

    <article class="adventure-activity-card">

      <span class="adventure-activity-icon">🧭</span>

      <span class="card-meta">
        📍 ${escapeHTML(activity.destination)}
      </span>

      <h3>${escapeHTML(activity.name)}</h3>

      <p>${escapeHTML(activity.description)}</p>

      <form
        class="activity-cost-form"
        data-cost-form="${escapeHTML(activity.id)}"
      >

        <label for="cost-${escapeHTML(activity.id)}">
          Estimated cost per person (USD)
        </label>

        <div class="activity-cost-input">

          <span>$</span>

          <input
            id="cost-${escapeHTML(activity.id)}"
            type="number"
            name="cost"
            min="0"
            max="100000"
            step="0.01"
            value="${escapeHTML(activity.cost)}"
            required
          >

          <button
            type="submit"
            class="activity-update"
          >
            Update
          </button>

        </div>

      </form>

      <div class="activity-group-total">

        <span>
          Total for ${travelers} traveler(s)
        </span>

        <strong>
          ${formatMoney(activity.cost * travelers)}
        </strong>

      </div>

      <div class="adventure-card-actions">

        <a
          href="${activityMapLink(activity)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          View location ↗
        </a>

        <button
          type="button"
          class="adventure-remove"
          data-remove-activity="${escapeHTML(activity.id)}"
        >
          Remove ✕
        </button>

      </div>

    </article>

  `).join("");

}

// Event delegation handles dynamically generated
// activity cards and their buttons.

const savedActivitiesList =
  document.getElementById("saved-activities-list");

if (savedActivitiesList) {

  savedActivitiesList.addEventListener("click", event => {

    const button =
      event.target.closest("[data-remove-activity]");

    if (button) {

      toggleActivity(button.dataset.removeActivity);

    }

  });

  savedActivitiesList.addEventListener("submit", event => {

    const form = event.target.closest("[data-cost-form]");

    if (!form) return;

    event.preventDefault();

    const cost = form.elements.cost.value;

    updateActivityCost(form.dataset.costForm, cost);

  });

}

// Remove all saved activities.

const clearActivitiesButton =
  document.getElementById("clear-activities");

if (clearActivitiesButton) {

  clearActivitiesButton.addEventListener("click", async () => {

    if (!canUpdateCollection()) return;

    if (!confirm("Clear all saved activities?")) return;

    cloudBusy = true;

    try {

      if (currentUser) {

        await cloudStorage.clearActivities(currentUser.id);

      } else {

        if (!writeStorage(ACTIVITY_KEY, [])) return;

      }

      savedActivities = [];

      refreshActivityViews();

      notify("Saved activities cleared.");

    } catch (error) {

      console.error("Clear activities error:", error);

      notify("Unable to clear saved activities.");

    } finally {

      cloudBusy = false;

    }

  });

}


/* ==================================================
   09. LIVE WEATHER — OPEN-METEO API

   Step 1: Convert a city name into coordinates.
   Step 2: Request current weather using coordinates.
   Step 3: Display the returned JSON information.
================================================== */

const weatherForm = document.getElementById("weather-form");
const weatherCityInput = document.getElementById("weather-city");
const weatherResult = document.getElementById("weather-result");

const weatherDescriptions = {

  0: ["☀️", "Clear sky"],
  1: ["🌤️", "Mainly clear"],
  2: ["⛅", "Partly cloudy"],
  3: ["☁️", "Overcast"],
  45: ["🌫️", "Foggy"],
  48: ["🌫️", "Foggy"],
  51: ["🌦️", "Light drizzle"],
  53: ["🌦️", "Moderate drizzle"],
  55: ["🌧️", "Dense drizzle"],
  61: ["🌦️", "Light rain"],
  63: ["🌧️", "Moderate rain"],
  65: ["🌧️", "Heavy rain"],
  80: ["🌦️", "Rain showers"],
  81: ["🌧️", "Moderate showers"],
  82: ["⛈️", "Heavy showers"],
  95: ["⛈️", "Thunderstorm"],
  96: ["⛈️", "Thunderstorm with hail"],
  99: ["⛈️", "Thunderstorm with hail"]

};

// Generate a travel recommendation based on weather.

function getWeatherTip(code, temperature) {

  if (code >= 95) {

    return "⛈️ Thunderstorms are possible. Consider indoor activities and check local weather alerts.";

  }

  if (code >= 51 && code <= 82) {

    return "🌧️ Pack an umbrella and consider indoor attractions.";

  }

  if (temperature >= 86) {

    return "☀️ Stay hydrated, wear sunscreen, and plan outdoor activities for cooler hours.";

  }

  if (temperature <= 65) {

    return "🧥 Bring a light jacket, especially in the hill country.";

  }

  return "🌴 Enjoy exploring Sri Lanka, and check local conditions before outdoor activities.";

}

let weatherRequest = 0;

// Fetch current weather information asynchronously.

async function checkWeather(city) {

  if (!weatherResult) return;

  const cleanedCity = city.trim();

  if (!cleanedCity) return;

  const request = ++weatherRequest;

  weatherResult.innerHTML = `
    <div class="weather-placeholder">

      <span>⏳</span>

      <h3>Checking the skies...</h3>

      <p>Fetching weather for ${escapeHTML(cleanedCity)}.</p>

    </div>
  `;

  try {

    // First API request: geocoding.

    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanedCity)}&count=10&language=en&format=json`
    );

    if (!geoResponse.ok) {

      throw new Error("City search failed.");

    }

    const geoData = await geoResponse.json();

    const location = geoData.results?.find(
      place => place.country_code === "LK"
    );

    if (!location) {

      throw new Error("Destination not found in Sri Lanka.");

    }

    // Second API request: current weather.

    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=Asia%2FColombo`
    );

    if (!weatherResponse.ok) {

      throw new Error("Weather request failed.");

    }

    const weatherData = await weatherResponse.json();

    // Ignore older responses when a new search begins.

    if (request !== weatherRequest) return;

    const current = weatherData.current;

    if (!current) {

      throw new Error("Weather information is unavailable.");

    }

    const [icon, description] =
      weatherDescriptions[current.weather_code] ||
      ["🌤️", "Current conditions"];

    const temperature = Math.round(current.temperature_2m);

    weatherResult.innerHTML = `
      <div class="weather-current">

        <div class="weather-icon">${icon}</div>

        <h3>${escapeHTML(location.name)}, Sri Lanka</h3>

        <div class="weather-temperature">
          ${temperature}°F
        </div>

        <p class="weather-description">
          ${description}
        </p>

        <div class="weather-details">

          <div>

            <strong>
              ${Math.round(current.apparent_temperature)}°F
            </strong>

            <span>Feels Like</span>

          </div>

          <div>

            <strong>
              ${current.relative_humidity_2m}%
            </strong>

            <span>Humidity</span>

          </div>

          <div>

            <strong>
              ${Math.round(current.wind_speed_10m)} mph
            </strong>

            <span>Wind Speed</span>

          </div>

        </div>

        <div class="weather-tip">

          ${getWeatherTip(
            current.weather_code,
            temperature
          )}

        </div>

      </div>
    `;

    // Remember the last searched city.

    try {

      localStorage.setItem(
        "ceylon-last-weather-city",
        cleanedCity
      );

    } catch {}

  } catch (error) {

    if (request !== weatherRequest) return;

    weatherResult.innerHTML = `
      <div class="weather-placeholder">

        <span>⚠️</span>

        <h3>Couldn't load weather</h3>

        <p>${escapeHTML(error.message)}</p>

        <p>
          Try another destination or check your connection.
        </p>

      </div>
    `;

  }

}

// Weather form and popular city buttons.

if (weatherForm && weatherCityInput) {

  weatherForm.addEventListener("submit", event => {

    event.preventDefault();

    checkWeather(weatherCityInput.value);

  });

  document.querySelectorAll(".popular-cities button")
    .forEach(button => {

      button.addEventListener("click", () => {

        weatherCityInput.value = button.dataset.city;

        checkWeather(button.dataset.city);

      });

    });

  try {

    const lastCity =
      localStorage.getItem("ceylon-last-weather-city");

    if (lastCity) {

      weatherCityInput.value = lastCity;

    }

  } catch {}

}


/* ==================================================
   10. REAL HOTELS — GEOAPIFY API & LEAFLET MAP
================================================== */

// Geoapify browser API key.
// Restrict this key to approved website origins
// through the Geoapify dashboard where possible.

const GEOAPIFY_API_KEY = "38db57cc5c7c41408d833dfb4e78b15e";

// Destination coordinates: longitude, latitude.

const hotelDestinations = {

  Ella: [81.0466, 6.8667],
  Sigiriya: [80.7603, 7.9570],
  Mirissa: [80.4583, 5.9483],
  Kandy: [80.6337, 7.2906],
  Galle: [80.2170, 6.0535],
  "Nuwara Eliya": [80.7829, 6.9497]

};

const hotelGrid = document.getElementById("stays-grid");
const hotelLocation = document.getElementById("stay-location");
const hotelType = document.getElementById("stay-type");
const hotelStatus = document.getElementById("hotel-status");

const viewMoreHotelsButton =
  document.getElementById("view-more-hotels");

let hotelMap = null;
let hotelMarkers = null;

const markerLookup = new Map();

let currentHotels = [];
let visibleHotelCount = 6;
let hotelRequest = 0;

// Initialize the Leaflet interactive map.

if (
  document.getElementById("hotel-map") &&
  typeof L !== "undefined"
) {

  hotelMap = L.map("hotel-map").setView(
    [7.8731, 80.7718],
    8
  );

  L.tileLayer(
    `https://maps.geoapify.com/v1/tile/osm-carto/{z}/{x}/{y}.png?apiKey=${GEOAPIFY_API_KEY}`,
    {
      attribution: "&copy; OpenStreetMap contributors | Powered by Geoapify",
      maxZoom: 19
    }
  ).addTo(hotelMap);

  hotelMarkers = L.layerGroup().addTo(hotelMap);

}

// Determine whether a hotel is saved.

function isHotelSaved(id) {

  return favoriteHotels.some(hotel => hotel.id === id);

}

// Validate external hotel website addresses.

function getHotelWebsite(hotel) {

  try {

    const url = new URL(hotel.website);

    if (
      url.protocol === "https:" ||
      url.protocol === "http:"
    ) {

      return url.href;

    }

  } catch {}

  return "";

}

// Generate an accommodation search link.

function getHotelBookingLink(hotel) {

  return "https://www.booking.com/searchresults.html?ss=" +
    encodeURIComponent(
      hotel.name + ", " +
      (hotel.city || "") +
      ", Sri Lanka"
    );

}

// Generate hotel website and price-search buttons.

function hotelLinksHTML(hotel) {

  const website = getHotelWebsite(hotel);

  return `
    <div class="hotel-external-links">

      ${website ? `

        <a
          href="${escapeHTML(website)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          🌐 Visit hotel website ↗
        </a>

      ` : ""}

      <a
        href="${escapeHTML(getHotelBookingLink(hotel))}"
        target="_blank"
        rel="noopener noreferrer"
      >
        💰 Find rooms & prices ↗
      </a>

    </div>
  `;

}

// Display the accommodation search results.

function renderHotelCards() {

  if (!hotelGrid) return;

  hotelGrid.innerHTML = currentHotels
    .slice(0, visibleHotelCount)
    .map(hotel => {

      const isSaved = isHotelSaved(hotel.id);

      return `
        <article class="stay-card">

          <div class="stay-content">

            <span class="stay-location">
              📍 ${escapeHTML(hotel.city)}
            </span>

            <h3>${escapeHTML(hotel.name)}</h3>

            <p class="stay-description">
              ${escapeHTML(hotel.address)}
            </p>

            ${hotelLinksHTML(hotel)}

            <div class="stay-footer">

              <button
                type="button"
                class="hotel-map-button"
                data-map-hotel="${escapeHTML(hotel.id)}"
              >
                View on map ↗
              </button>

              <button
                type="button"
                class="stay-save ${isSaved ? "saved" : ""}"
                data-hotel-id="${escapeHTML(hotel.id)}"
                aria-pressed="${isSaved}"
              >
                ${isSaved ? "♥ Saved" : "♡ Save"}
              </button>

            </div>

          </div>

        </article>
      `;

    }).join("");

  if (viewMoreHotelsButton) {

    viewMoreHotelsButton.hidden =
      visibleHotelCount >= currentHotels.length;

  }

}

// Retrieve real accommodation information from Geoapify.

async function loadRealHotels() {

  if (
    !hotelGrid ||
    !hotelLocation ||
    !hotelType ||
    !hotelStatus
  ) return;

  if (GEOAPIFY_API_KEY.startsWith("PASTE_")) {

    hotelStatus.textContent =
      "Please configure your Geoapify API key.";

    return;

  }

  const request = ++hotelRequest;

  const destination =
    hotelLocation.value === "all"
      ? "Ella"
      : hotelLocation.value;

  const coordinates = hotelDestinations[destination];

  if (!coordinates) {

    hotelStatus.textContent = "Unknown destination.";

    return;

  }

  const [lon, lat] = coordinates;

  currentHotels = [];
  visibleHotelCount = 6;

  hotelGrid.innerHTML = "";

  hotelStatus.textContent =
    "Searching for accommodations...";

  if (viewMoreHotelsButton) {

    viewMoreHotelsButton.hidden = true;

  }

  if (hotelMarkers) {

    hotelMarkers.clearLayers();

  }

  markerLookup.clear();

  const categories =
    hotelType.value === "all"
      ? "accommodation"
      : `accommodation.${hotelType.value}`;

  // Search within a 10-kilometer radius.

  const params = new URLSearchParams({

    categories,
    filter: `circle:${lon},${lat},10000`,
    bias: `proximity:${lon},${lat}`,
    limit: "30",
    apiKey: GEOAPIFY_API_KEY

  });

  try {

    const response = await fetch(
      `https://api.geoapify.com/v2/places?${params}`
    );

    if (!response.ok) {

      throw new Error(
        `Hotel request failed: ${response.status}`
      );

    }

    const data = await response.json();

    if (request !== hotelRequest) return;

    // Convert API results into simplified hotel objects.

    currentHotels = (data.features || [])

      .filter(feature => {

        const p = feature.properties;

        return p &&
          p.place_id &&
          p.name &&
          Number.isFinite(p.lat) &&
          Number.isFinite(p.lon);

      })

      .map(feature => {

        const p = feature.properties;

        return {

          id: String(p.place_id),
          name: p.name,
          city: p.city || destination,
          address: p.formatted ||
            p.address_line2 ||
            "Sri Lanka",
          lat: p.lat,
          lon: p.lon,
          website: p.website ||
            p.contact?.website ||
            p.datasource?.raw?.website ||
            p.datasource?.raw?.["contact:website"] ||
            ""

        };

      });

    // Restore old guest hotel records when possible.
    // Never copy signed-in account data into guest storage.

    if (cloudReady && !currentUser && !cloudBusy) {

      let updatedFavorites = false;

      const refreshedHotels = favoriteHotels.map(favorite => {

        const matchingHotel = currentHotels.find(
          hotel => hotel.id === favorite.id
        );

        if (matchingHotel) {

          updatedFavorites = true;

          return matchingHotel;

        }

        return favorite;

      });

      if (
        updatedFavorites &&
        writeStorage(HOTEL_KEY, refreshedHotels)
      ) {

        favoriteHotels = refreshedHotels;

      }

    }

    if (!currentHotels.length) {

      hotelStatus.textContent =
        `No named accommodations found near ${destination}.`;

      return;

    }

    hotelStatus.textContent =
      `Found ${currentHotels.length} accommodations near ${destination}.`;

    renderHotelCards();

    // Add each accommodation to the interactive map.

    if (hotelMap && hotelMarkers) {

      const bounds = [];

      currentHotels.forEach(hotel => {

        const marker = L.marker([
          hotel.lat,
          hotel.lon
        ]);

        const popup = document.createElement("div");

        popup.textContent = hotel.name;

        marker.bindPopup(popup);

        hotelMarkers.addLayer(marker);

        markerLookup.set(hotel.id, marker);

        bounds.push([
          hotel.lat,
          hotel.lon
        ]);

      });

      if (bounds.length) {

        hotelMap.fitBounds(bounds, {
          padding: [30, 30],
          maxZoom: 14
        });

      }

    }

  } catch (error) {

    if (request !== hotelRequest) return;

    console.error("Hotel API error:", error);

    hotelStatus.textContent =
      "Unable to load accommodations. Check your API key and internet connection.";

  }

}

// Hotel filter event listeners.

if (hotelLocation && hotelType) {

  hotelLocation.addEventListener("change", loadRealHotels);

  hotelType.addEventListener("change", loadRealHotels);

}

// Show six additional accommodations.

if (viewMoreHotelsButton) {

  viewMoreHotelsButton.addEventListener("click", () => {

    visibleHotelCount += 6;

    renderHotelCards();

  });

}

// Handle hotel save buttons and map buttons.

if (hotelGrid) {

  hotelGrid.addEventListener("click", event => {

    const saveButton =
      event.target.closest("[data-hotel-id]");

    const mapButton =
      event.target.closest("[data-map-hotel]");

    if (saveButton) {

      const hotel = currentHotels.find(
        item => item.id === saveButton.dataset.hotelId
      );

      if (hotel) toggleHotel(hotel);

    }

    if (mapButton) {

      const marker = markerLookup.get(
        mapButton.dataset.mapHotel
      );

      if (marker && hotelMap) {

        document.getElementById("hotel-map")
          .scrollIntoView({
            behavior: "smooth",
            block: "center"
          });

        hotelMap.setView(marker.getLatLng(), 16);

        marker.openPopup();

      } else {

        notify("The interactive map is unavailable.");

      }

    }

  });

}


/* ==================================================
   11. SAVED ACCOMMODATIONS
================================================== */

// Save or remove a hotel from the collection.

async function toggleHotel(hotel) {

  if (!canUpdateCollection()) return;

  const alreadySaved = isHotelSaved(hotel.id);

  cloudBusy = true;

  try {

    const updatedHotels = alreadySaved
      ? favoriteHotels.filter(item => item.id !== hotel.id)
      : [...favoriteHotels, hotel];

    if (currentUser) {

      if (alreadySaved) {

        await cloudStorage.removeHotel(
          currentUser.id,
          hotel.id
        );

      } else {

        await cloudStorage.saveHotel(
          currentUser.id,
          hotel
        );

      }

    } else {

      if (!writeStorage(HOTEL_KEY, updatedHotels)) return;

    }

    favoriteHotels = updatedHotels;

    updateNavigationCount();
    renderHotelCards();
    renderSavedHotels();

    notify(
      alreadySaved
        ? `${hotel.name} removed from your adventure.`
        : `${hotel.name} saved to your adventure!`
    );

  } catch (error) {

    console.error("Hotel save error:", error);

    notify("Unable to update your saved hotels.");

  } finally {

    cloudBusy = false;

  }

}

// Generate the saved accommodation cards.

function renderSavedHotels() {

  const list = document.getElementById("saved-hotels-list");
  const count = document.getElementById("saved-hotels-count");

  if (count) count.textContent = favoriteHotels.length;

  if (!list) return;

  if (!favoriteHotels.length) {

    list.innerHTML = `
      <div class="saved-empty">

        No saved accommodations yet.
        Discover hotels and save your favorite stays.

      </div>
    `;

    return;

  }

  list.innerHTML = favoriteHotels.map(hotel => {

    const hasCoordinates =
      Number.isFinite(hotel.lat) &&
      Number.isFinite(hotel.lon);

    return `
      <article class="adventure-hotel-card">

        <span class="adventure-hotel-icon">🏨</span>

        <h3>${escapeHTML(hotel.name)}</h3>

        <p>
          📍 ${escapeHTML(hotel.city || "Sri Lanka")}
        </p>

        <p>
          ${escapeHTML(
            hotel.address ||
            "Search this accommodation again to restore its details."
          )}
        </p>

        ${hotelLinksHTML(hotel)}

        <div class="adventure-card-actions">

          ${hasCoordinates ? `

            <a
              href="https://www.openstreetmap.org/?mlat=${hotel.lat}&mlon=${hotel.lon}#map=16/${hotel.lat}/${hotel.lon}"
              target="_blank"
              rel="noopener noreferrer"
            >
              View location ↗
            </a>

          ` : ""}

          <button
            type="button"
            class="adventure-remove"
            data-remove-hotel="${escapeHTML(hotel.id)}"
          >
            Remove ✕
          </button>

        </div>

      </article>
    `;

  }).join("");

}

const savedHotelsList =
  document.getElementById("saved-hotels-list");

if (savedHotelsList) {

  savedHotelsList.addEventListener("click", event => {

    const button =
      event.target.closest("[data-remove-hotel]");

    if (!button) return;

    const hotel = favoriteHotels.find(
      item => item.id === button.dataset.removeHotel
    );

    if (hotel) toggleHotel(hotel);

  });

}


/* ==================================================
   12. PERSONALIZED TRIP PLANNER
================================================== */

const plannerForm = document.getElementById("trip-form");
const plannerResult = document.getElementById("planner-results");

// Estimated daily expenses per traveler in USD.

const dailyRates = {

  budget: {
    accommodation: 25,
    food: 15,
    transport: 10,
    activities: 10
  },

  comfort: {
    accommodation: 65,
    food: 30,
    transport: 20,
    activities: 25
  },

  luxury: {
    accommodation: 160,
    food: 65,
    transport: 50,
    activities: 60
  }

};

// Retrieve the trip already loaded into application state.
// This avoids making repeated database requests.

function getSavedTrip() {

  const trip = cloudTrip;

  if (
    trip &&
    Array.isArray(trip.itinerary) &&
    Number.isInteger(trip.travelers) &&
    trip.travelers >= 1 &&
    trip.travelers <= 20 &&
    Number.isFinite(trip.accommodation) &&
    Number.isFinite(trip.food) &&
    Number.isFinite(trip.transport) &&
    Number.isFinite(trip.activities) &&
    Number.isFinite(trip.total)
  ) {

    return trip;

  }

  return null;

}

// Generate the trip summary and suggested itinerary.

function tripSummaryHTML(trip) {

  const budget = calculateBudget(trip);

  return `
    <h3>Your Sri Lanka Adventure 🌴</h3>

    <p>
      ${escapeHTML(trip.days)} days ·
      ${escapeHTML(trip.travelers)} traveler(s) ·
      ${escapeHTML(trip.style)}
    </p>

    <p>
      ${escapeHTML(trip.startDate || "Date not recorded")}
      →
      ${escapeHTML(trip.endDate || "Date not recorded")}
    </p>

    <p class="budget-total">
      ${formatMoney(budget.total)}
    </p>

    <p>Estimated total budget (USD)</p>

    ${budgetBreakdownHTML(budget)}

    <h3 style="margin-top:30px;">
      Your Suggested Itinerary
    </h3>

    <ol class="itinerary-list">

      ${trip.itinerary.map(item => `

        <li>

          <strong>
            ${escapeHTML(item.destination)}
          </strong>

          — ${escapeHTML(item.days)}
          ${item.days === 1 ? "day" : "days"}

        </li>

      `).join("")}

    </ol>

    <p class="budget-disclaimer">

      These are illustrative planning estimates,
      not live travel prices.

    </p>
  `;

}

// Process the trip planner form.

if (plannerForm && plannerResult) {

  plannerForm.addEventListener("submit", async event => {

    event.preventDefault();

    if (!canUpdateCollection()) return;

    const startDate =
      document.getElementById("trip-start").value;

    const endDate =
      document.getElementById("trip-end").value;

    const start = new Date(startDate + "T00:00:00Z");
    const end = new Date(endDate + "T00:00:00Z");

    // Include both the arrival and departure dates.

    const days = Math.round(
      (end - start) / (1000 * 60 * 60 * 24)
    ) + 1;

    const travelers = Number(
      document.getElementById("trip-travelers").value
    );

    const style =
      document.getElementById("trip-style").value;

    const selectedDestinations = Array.from(
      document.getElementById("trip-destinations")
        .selectedOptions
    ).map(option => option.value);

    // Validate the form before calculating expenses.

    if (
      !Number.isInteger(days) ||
      days < 1 ||
      days > 365 ||
      !Number.isInteger(travelers) ||
      travelers < 1 ||
      travelers > 20 ||
      !Object.hasOwn(dailyRates, style) ||
      selectedDestinations.length === 0
    ) {

      alert(
        "Please enter valid trip details and select a destination."
      );

      return;

    }

    if (selectedDestinations.length > days) {

      alert(
        "Please allow at least one day for each selected destination."
      );

      return;

    }

    const rates = dailyRates[style];

    const accommodation =
      rates.accommodation * days * travelers;

    const food =
      rates.food * days * travelers;

    const transport =
      rates.transport * days * travelers;

    // Preserve the original activity allowance.
    // The budget function will replace it when
    // individual activities have been selected.

    const activities =
      rates.activities * days * travelers;

    const total =
      accommodation +
      food +
      transport +
      activities;

    // Divide the available days among destinations.

    const baseDays = Math.floor(
      days / selectedDestinations.length
    );

    const extraDays =
      days % selectedDestinations.length;

    const itinerary = selectedDestinations.map(
      (destination, index) => ({

        destination:
          destinations.find(
            item => item.id === destination
          )?.name || destination,

        days: baseDays + (index < extraDays ? 1 : 0)

      })
    );

    // Store the trip as a JavaScript object.

    const trip = {

      startDate,
      endDate,
      days,
      travelers,
      style,
      destinations: selectedDestinations,
      accommodation,
      food,
      transport,
      activities,
      total,
      itinerary,
      createdAt: new Date().toISOString()

    };

    cloudBusy = true;

    try {

      if (currentUser) {

        await cloudStorage.saveTrip(
          currentUser.id,
          trip
        );

      } else {

        if (!writeStorage(TRIP_KEY, trip)) return;

      }

      cloudTrip = trip;

      plannerResult.innerHTML = tripSummaryHTML(trip);

      renderSavedTrip();
      renderSavedActivities();
      renderTravelBudget();

      notify("Your trip has been saved!");

    } catch (error) {

      console.error("Trip save error:", error);

      notify("Unable to save your trip.");

    } finally {

      cloudBusy = false;

    }

  });

}

// Restore a previously saved trip into the planner form.

function restorePlannerTrip() {

  if (!plannerForm || !plannerResult) return;

  const previousTrip = getSavedTrip();

  if (!previousTrip) return;

  plannerResult.innerHTML =
    tripSummaryHTML(previousTrip);

  document.getElementById("trip-start").value =
    previousTrip.startDate || "";

  document.getElementById("trip-end").value =
    previousTrip.endDate || "";

  document.getElementById("trip-travelers").value =
    previousTrip.travelers;

  document.getElementById("trip-style").value =
    previousTrip.style;

  Array.from(
    document.getElementById("trip-destinations").options
  ).forEach(option => {

    option.selected =
      (previousTrip.destinations || [])
        .includes(option.value);

  });

}

// Display the saved trip in My Adventure.

function renderSavedTrip() {

  const container = document.getElementById("saved-trip");

  if (!container) return;

  const trip = getSavedTrip();

  if (!trip) {

    container.innerHTML = `
      <div class="saved-empty">

        You haven't planned a trip yet.
        Create your personalized Sri Lankan adventure.

      </div>
    `;

    return;

  }

  container.innerHTML = `

    ${tripSummaryHTML(trip)}

    <div class="adventure-card-actions">

      <a
        class="button button-primary"
        href="planner.html"
      >
        Edit my trip ↗
      </a>

      <button
        type="button"
        class="adventure-remove"
        id="delete-trip"
      >
        Delete trip ✕
      </button>

    </div>

  `;

  document.getElementById("delete-trip")
    .addEventListener("click", deleteSavedTrip);

}

// Delete the saved trip.

async function deleteSavedTrip() {

  if (!canUpdateCollection()) return;

  if (!confirm("Delete your saved trip?")) return;

  cloudBusy = true;

  try {

    if (currentUser) {

      await cloudStorage.deleteTrip(currentUser.id);

    } else {

      localStorage.removeItem(TRIP_KEY);

    }

    cloudTrip = null;

    renderSavedTrip();
    renderSavedActivities();
    renderTravelBudget();

    notify("Saved trip deleted.");

  } catch (error) {

    console.error("Trip deletion error:", error);

    notify("Unable to delete your saved trip.");

  } finally {

    cloudBusy = false;

  }

}


/* ==================================================
   13. DYNAMIC TRAVEL BUDGET

   Activity total = sum of individual activity prices
                    multiplied by number of travelers.

   Trip total = accommodation + food + transportation
                + activity expenses.

   Selected activities replace the general activity
   allowance to prevent double-counting.
================================================== */

// Use the saved trip's traveler count when available.

function getBudgetTravelerCount() {

  const trip = getSavedTrip();

  return trip ? trip.travelers : budgetTravelers;

}

// Calculate the combined activity cost per person.

function calculateActivityCost() {

  return savedActivities.reduce(
    (total, activity) => total + Number(activity.cost),
    0
  );

}

// Calculate the current budget without changing
// the original trip stored in the database.

function calculateBudget(trip = getSavedTrip()) {

  const travelers = trip
    ? trip.travelers
    : budgetTravelers;

  const activityCostPerPerson =
    calculateActivityCost();

  const selectedActivityTotal =
    activityCostPerPerson * travelers;

  const hasSelectedActivities =
    savedActivities.length > 0;

  const accommodation = trip
    ? trip.accommodation
    : 0;

  const food = trip
    ? trip.food
    : 0;

  const transport = trip
    ? trip.transport
    : 0;

  // If activities are selected, use their combined
  // price instead of the original daily allowance.

  const activities = hasSelectedActivities
    ? selectedActivityTotal
    : (trip ? trip.activities : 0);

  const total =
    accommodation +
    food +
    transport +
    activities;

  // Identify selected activities outside the itinerary.

  const outsideItinerary = trip
    ? savedActivities.filter(activity =>
        !(trip.destinations || []).some(destination =>
          destination === activity.destinationId ||
          destination === activity.destination
        )
      )
    : [];

  return {

    travelers,
    accommodation,
    food,
    transport,
    activities,
    activityCostPerPerson,
    selectedActivityTotal,
    hasSelectedActivities,
    hasTrip: Boolean(trip),
    outsideItinerary,
    total

  };

}

// Generate the detailed budget breakdown.

function budgetBreakdownHTML(budget) {

  return `
    <div class="budget-breakdown">

      ${budget.hasTrip ? `

        <div class="budget-row">

          <span>🏨 Accommodation</span>

          <strong>
            ${formatMoney(budget.accommodation)}
          </strong>

        </div>

        <div class="budget-row">

          <span>🍽️ Food</span>

          <strong>
            ${formatMoney(budget.food)}
          </strong>

        </div>

        <div class="budget-row">

          <span>🚗 Transportation</span>

          <strong>
            ${formatMoney(budget.transport)}
          </strong>

        </div>

      ` : ""}

      <div class="budget-row">

        <span>

          🎟️ ${budget.hasSelectedActivities
            ? "Selected activities"
            : "General activity allowance"}

        </span>

        <strong>
          ${formatMoney(budget.activities)}
        </strong>

      </div>

      <div class="budget-row budget-final-row">

        <span>
          ${budget.hasTrip
            ? "Estimated trip total"
            : "Estimated activity total"}
        </span>

        <strong>
          ${formatMoney(budget.total)}
        </strong>

      </div>

    </div>

    ${budget.hasSelectedActivities ? `

      <p class="budget-disclaimer">

        Selected activity prices are calculated once
        per traveler. They replace the general
        activity allowance.

      </p>

    ` : ""}

    ${budget.outsideItinerary.length ? `

      <p class="budget-disclaimer">

        ⚠️ Some saved activities are outside your planned
        destinations. Their costs are included, but you
        may need to adjust your itinerary.

      </p>

    ` : ""}
  `;

}

// Display the complete budget dashboard.

function renderTravelBudget() {

  const container =
    document.getElementById("travel-budget");

  const travelerControl =
    document.getElementById("budget-traveler-control");

  const travelerInput =
    document.getElementById("budget-travelers");

  if (!container) return;

  const trip = getSavedTrip();

  const budget = calculateBudget(trip);

  if (travelerControl) {

    travelerControl.classList.toggle(
      "hidden",
      Boolean(trip)
    );

  }

  if (travelerInput) {

    travelerInput.value = budget.travelers;

  }

  if (!trip && !savedActivities.length) {

    container.innerHTML = `
      <div class="saved-empty">

        Save activities or create a personalized trip
        to calculate your travel budget.

      </div>
    `;

    return;

  }

  container.innerHTML = `

    <div class="budget-overview">

      <div class="budget-stat">

        <span>TRAVELERS</span>

        <strong>${budget.travelers}</strong>

      </div>

      <div class="budget-stat">

        <span>SAVED ACTIVITIES</span>

        <strong>${savedActivities.length}</strong>

      </div>

      <div class="budget-stat">

        <span>ACTIVITIES / PERSON</span>

        <strong>
          ${formatMoney(
            budget.activities / budget.travelers
          )}
        </strong>

      </div>

    </div>

    <div class="budget-main-total">

      <p class="eyebrow">

        ${trip
          ? "ESTIMATED TRIP BUDGET"
          : "ESTIMATED ACTIVITY BUDGET"}

      </p>

      <h3>${formatMoney(budget.total)}</h3>

      <p>
        Total for ${budget.travelers} traveler(s)
      </p>

    </div>

    ${budgetBreakdownHTML(budget)}

    ${!trip ? `

      <p class="budget-disclaimer">

        This total includes selected activities only.
        Create a trip to estimate accommodation,
        food and transportation expenses.

      </p>

    ` : ""}

  `;

}

// Allow users without a saved trip to adjust
// their traveler count.

const budgetTravelerInput =
  document.getElementById("budget-travelers");

if (budgetTravelerInput) {

  budgetTravelerInput.addEventListener("change", () => {

    if (!cloudReady || getSavedTrip()) return;

    const travelers = Number(budgetTravelerInput.value);

    if (
      !Number.isInteger(travelers) ||
      travelers < 1 ||
      travelers > 20
    ) {

      budgetTravelerInput.value = budgetTravelers;

      notify("Please enter between 1 and 20 travelers.");

      return;

    }

    budgetTravelers = travelers;

    // Guest preferences are stored in this browser.
    // Signed-in users use the current page's preference
    // until they create a saved trip.

    if (!currentUser) {

      writeStorage(TRAVELER_KEY, budgetTravelers);

    }

    renderSavedActivities();
    renderTravelBudget();

  });

}


/* ==================================================
   14. ACCOUNT NAVIGATION
================================================== */

// Change the navigation button according to
// the current authentication state.

function updateAccountNavigation() {

  const accountLink =
    document.getElementById("nav-account");

  if (!accountLink) return;

  if (currentUser) {

    accountLink.textContent = "Sign Out";

    accountLink.href = "#";

    accountLink.onclick = async event => {

      event.preventDefault();

      if (cloudBusy) {

        notify("Please wait for your collection to finish saving.");

        return;

      }

      try {

        const { error } =
          await supabaseClient.auth.signOut();

        if (error) throw error;

        window.location.href = "index.html";

      } catch (error) {

        console.error("Sign out error:", error);

        notify("Unable to sign out.");

      }

    };

  } else {

    accountLink.textContent = "Sign In";

    accountLink.href = "account.html";

    accountLink.onclick = null;

  }

}


/* ==================================================
   15. APPLICATION INITIALIZATION

   This function runs when the website loads.

   Signed-in users:
   Retrieve their personal collection from Supabase.

   Guest users:
   Retrieve their collection from localStorage.

   Finally, update all visible website sections.
================================================== */

async function initializeCloudStorage() {

  const storageStatus =
    document.getElementById("storage-status");

  try {

    // Determine whether a user is signed in.

    const { data, error } =
      await supabaseClient.auth.getSession();

    if (error) throw error;

    currentUser = data.session?.user || null;

    updateAccountNavigation();

    if (currentUser) {

      // Retrieve the authenticated user's collection.

      const collection = await cloudStorage.load(
        currentUser.id
      );

      saved = collection.destinations;

      favoriteHotels = collection.hotels;

      savedActivities = collection.activities;

      cloudTrip = collection.trip;

    } else {

      // Retrieve the guest user's browser collection.

      saved = readStorage(STORAGE_KEY, []);

      favoriteHotels = readStorage(HOTEL_KEY, []);

      savedActivities = readStorage(ACTIVITY_KEY, []);

      cloudTrip = readStorage(TRIP_KEY, null);

      budgetTravelers = Number(
        readStorage(TRAVELER_KEY, 1)
      );

    }

    // Validate stored data before displaying it.

    if (!Array.isArray(saved)) saved = [];

    if (!Array.isArray(favoriteHotels)) favoriteHotels = [];

    if (!Array.isArray(savedActivities)) savedActivities = [];

    if (
      !Number.isInteger(budgetTravelers) ||
      budgetTravelers < 1 ||
      budgetTravelers > 20
    ) {

      budgetTravelers = 1;

    }

    // Remove invalid destination IDs.

    saved = saved.filter(id =>
      destinations.some(destination => destination.id === id)
    );

    // Preserve older hotel records.

    favoriteHotels = favoriteHotels.map(hotel =>
      typeof hotel === "string"
        ? {
            id: hotel,
            name: "Previously saved accommodation"
          }
        : hotel
    ).filter(hotel => hotel && hotel.id);

    // Validate saved activity objects and costs.

    savedActivities = savedActivities
      .filter(activity =>
        activity &&
        activity.id &&
        activity.name &&
        activity.cost !== null &&
        activity.cost !== "" &&
        Number.isFinite(Number(activity.cost)) &&
        Number(activity.cost) >= 0
      )
      .map(activity => ({
        ...activity,
        cost: Number(activity.cost)
      }));

    cloudReady = true;

    // Display the appropriate storage status.

    if (storageStatus) {

      storageStatus.textContent = currentUser

        ? "Your travel collection is saved to your account. Access your adventure from any device."

        : "Your travel collection is saved in this browser. Sign in to access your adventure from any device.";

    }

    // Update all visible website components.

    updateNavigationCount();

    renderDestinations();

    renderSaved();

    renderHotelCards();

    renderSavedHotels();

    renderSavedActivities();

    restorePlannerTrip();

    renderSavedTrip();

    renderTravelBudget();

  } catch (error) {

    console.error("Cloud storage error:", error);

    cloudReady = false;

    if (storageStatus) {

      storageStatus.textContent =
        "Unable to load your travel collection. Please refresh and try again.";

    }

    notify("Unable to load your travel collection.");

  }

  // Public browsing remains available even if
  // personal collection loading fails.

  renderDestinations();

  if (hotelLocation && hotelType) {

    loadRealHotels();

  }

}

// Start the application after all functions
// and variables have been defined.

initializeCloudStorage();