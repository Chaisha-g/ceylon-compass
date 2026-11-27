# Ceylon Compass

### Interactive Travel Discovery & Planning Platform

## Project Overview

Ceylon Compass is an interactive web application designed to simplify travel discovery and trip planning across Sri Lanka. The platform combines destination exploration, hotel discovery, local cuisine, adventure activities, weather information, and personalized travel planning within a single digital experience.

Developed as an academic web development project at the University of South Florida, Ceylon Compass demonstrates practical skills in frontend development, REST API integration, cloud database management, user authentication, and responsive web design.

## Key Features

- **Destination Discovery:** Explore popular travel destinations across Sri Lanka.
- **Hotel Discovery:** Discover accommodation options using real-world location data.
- **Interactive Maps:** Visualize hotel locations through interactive maps.
- **Food & Cuisine:** Explore traditional Sri Lankan cuisine and restaurant locations.
- **Adventure Activities:** Discover and save travel experiences.
- **Weather Integration:** Access weather information to support travel decisions.
- **Trip Planner:** Organize personalized travel plans and estimated budgets.
- **User Authentication:** Create accounts and access personalized travel information.
- **Cloud Storage:** Save hotels, destinations, activities, and travel plans.
- **Responsive Design:** Access the platform across desktop and mobile devices.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and content |
| CSS3 | Styling and responsive layouts |
| JavaScript | Interactive functionality and application logic |
| Supabase | Cloud database and user authentication |
| PostgreSQL | Relational database management |
| Geoapify API | Hotel, restaurant, and location data |
| Open-Meteo API | Weather information |
| Leaflet.js | Interactive map visualization |
| LocalStorage | Browser-based data persistence |
| REST APIs | External service integration |
| JSON | Structured data exchange |
| GitHub | Source code management |

## Application Architecture

The application integrates three primary layers:

- **Presentation Layer:** HTML, CSS, and responsive user interfaces.
- **Application Layer:** JavaScript, interactive functionality, and API integrations.
- **Data Layer:** Supabase, PostgreSQL, cloud persistence, and browser storage.

## Database Architecture

The application uses Supabase and PostgreSQL to manage personalized travel information.

| Database Table | Purpose |
|---|---|
| saved_destinations | Stores user-selected destinations |
| saved_hotels | Stores saved accommodation options |
| saved_activities | Stores selected adventure activities |
| saved_trips | Stores personalized travel plans |

## Security & Authentication

- Supabase user authentication
- User-specific database records
- Row Level Security (RLS) policies
- Browser-compatible publishable API keys
- HTTP referrer restrictions for Geoapify API access

## External API Integrations

### Geoapify API

Provides location-based information for hotels, restaurants, and interactive map functionality.

### Open-Meteo API

Provides weather information to support informed travel planning decisions.

### Supabase

Supports authentication, cloud database operations, and personalized data persistence.

## Project Structure

    ceylon-compass/
    ├── images/
    ├── index.html
    ├── destinations.html
    ├── hotels.html
    ├── food.html
    ├── adventure.html
    ├── weather.html
    ├── planner.html
    ├── account.html
    ├── styles.css
    ├── script.js
    ├── food.js
    ├── account.js
    ├── cloud-storage.js
    ├── supabase-config.js
    └── README.md

## Technical Skills Demonstrated

- Web application development
- REST API integration
- Relational database management
- Cloud service integration
- User authentication and authorization
- Responsive UI development
- JSON data processing
- Client-side programming
- API security configuration
- Application testing and debugging
- Technical problem-solving
- Version control

## Project Objectives

- Build an interactive, user-centered web application.
- Integrate external APIs to provide meaningful real-world information.
- Implement personalized travel planning through cloud-based data storage.
- Apply database security and authentication principles.
- Deliver a responsive and intuitive digital experience.

## Future Enhancements

- AI-powered travel recommendations
- Intelligent itinerary generation
- Advanced budget analytics
- Personalized destination recommendations
- Multilingual support

## Developer

**Chaisha Gallage**

Bachelor of Science in Information Technology  
University of South Florida

Developed as part of CGS 3853 — Web Systems for IT.

---

*Ceylon Compass — Discover Sri Lanka. Explore More. Plan Smarter.*
