/* ==========================================
   CEYLON COMPASS — CLOUD STORAGE
   Database: Supabase
   Purpose: Manage personal travel collections
========================================== */

const cloudStorage = {

  /* ==========================================
     01. USER AUTHENTICATION
  ========================================== */

  // Retrieve the currently authenticated user.
  async getUser() {

    const { data, error } =
      await supabaseClient.auth.getUser();

    if (error) throw error;

    return data.user;

  },


  /* ==========================================
     02. LOAD PERSONAL TRAVEL COLLECTION
  ========================================== */

  // Retrieve all saved information belonging to a user.
  // Promise.all allows multiple database requests
  // to execute concurrently.

  async load(userId) {

    const [places, hotels, activities, trip] =
      await Promise.all([

        supabaseClient
          .from("saved_destinations")
          .select("destination_id")
          .eq("user_id", userId),

        supabaseClient
          .from("saved_hotels")
          .select("hotel_data")
          .eq("user_id", userId),

        supabaseClient
          .from("saved_activities")
          .select("activity_data")
          .eq("user_id", userId),

        supabaseClient
          .from("saved_trips")
          .select("trip_data")
          .eq("user_id", userId)
          .maybeSingle()

      ]);

    // Stop execution if any database request fails.

    if (places.error) throw places.error;
    if (hotels.error) throw hotels.error;
    if (activities.error) throw activities.error;
    if (trip.error) throw trip.error;

    // Convert database records into JavaScript objects
    // and arrays that the website can use.

    return {

      destinations: places.data.map(
        item => item.destination_id
      ),

      hotels: hotels.data.map(
        item => item.hotel_data
      ),

      activities: activities.data.map(
        item => item.activity_data
      ),

      trip: trip.data?.trip_data || null

    };

  },


  /* ==========================================
     03. SAVED DESTINATIONS
  ========================================== */

  // Insert a destination or update an existing record.

  async saveDestination(userId, destinationId) {

    const { error } = await supabaseClient
      .from("saved_destinations")
      .upsert({

        user_id: userId,
        destination_id: destinationId

      }, {

        onConflict: "user_id,destination_id"

      });

    if (error) throw error;

  },


  // Remove one destination from the user's collection.

  async removeDestination(userId, destinationId) {

    const { error } = await supabaseClient
      .from("saved_destinations")
      .delete()
      .eq("user_id", userId)
      .eq("destination_id", destinationId);

    if (error) throw error;

  },


  // Remove all destinations belonging to the user.

  async clearDestinations(userId) {

    const { error } = await supabaseClient
      .from("saved_destinations")
      .delete()
      .eq("user_id", userId);

    if (error) throw error;

  },


  /* ==========================================
     04. SAVED ACCOMMODATIONS
  ========================================== */

  // Store hotel information as a JSON object.

  async saveHotel(userId, hotel) {

    const { error } = await supabaseClient
      .from("saved_hotels")
      .upsert({

        user_id: userId,
        hotel_id: hotel.id,
        hotel_data: hotel

      }, {

        onConflict: "user_id,hotel_id"

      });

    if (error) throw error;

  },


  // Remove a specific saved accommodation.

  async removeHotel(userId, hotelId) {

    const { error } = await supabaseClient
      .from("saved_hotels")
      .delete()
      .eq("user_id", userId)
      .eq("hotel_id", hotelId);

    if (error) throw error;

  },


  /* ==========================================
     05. SAVED ACTIVITIES
  ========================================== */

  // Save a selected activity.
  // The activity object contains its ID, name,
  // destination, description and estimated cost.
  //
  // Upsert also allows the user to update the
  // estimated cost without creating duplicates.

  async saveActivity(userId, activity) {

    const { error } = await supabaseClient
      .from("saved_activities")
      .upsert({

        user_id: userId,
        activity_id: activity.id,
        activity_data: activity

      }, {

        onConflict: "user_id,activity_id"

      });

    if (error) throw error;

  },


  // Remove an individual saved activity.

  async removeActivity(userId, activityId) {

    const { error } = await supabaseClient
      .from("saved_activities")
      .delete()
      .eq("user_id", userId)
      .eq("activity_id", activityId);

    if (error) throw error;

  },


  // Remove all saved activities belonging to the user.

  async clearActivities(userId) {

    const { error } = await supabaseClient
      .from("saved_activities")
      .delete()
      .eq("user_id", userId);

    if (error) throw error;

  },


  /* ==========================================
     06. PERSONALIZED TRIP PLANNER
  ========================================== */

  // Save or update the user's personalized trip.
  // Each user has one saved trip containing dates,
  // travelers, itinerary and estimated expenses.

  async saveTrip(userId, trip) {

    const { error } = await supabaseClient
      .from("saved_trips")
      .upsert({

        user_id: userId,
        trip_data: trip,
        updated_at: new Date().toISOString()

      }, {

        onConflict: "user_id"

      });

    if (error) throw error;

  },


  // Delete the user's saved trip.

  async deleteTrip(userId) {

    const { error } = await supabaseClient
      .from("saved_trips")
      .delete()
      .eq("user_id", userId);

    if (error) throw error;

  }

};