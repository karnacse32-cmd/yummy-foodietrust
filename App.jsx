import React, { useEffect, useState } from "react";

// Put your MockAPI address here (from Step 1)
const API_URL = "https://<your-project-id>.mockapi.io/api/dishes";

function App() {
  const [dishes, setDishes] = useState([]);
  const [newDish, setNewDish] = useState({ dish: "", restaurant: "", zip: "", review: "", rating: "", photo: null });
  const [searchZip, setSearchZip] = useState("");
  const [searchRestaurant, setSearchRestaurant] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get snacks from the notebook
  useEffect(() => {
    setLoading(true);
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Oops, can't find snacks!");
        return res.json();
      })
      .then((data) => {
        setDishes(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Add a new snack review
  const addDish = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Pretend to save a picture (we'll add real pictures later)
    const dishData = { ...newDish, photo: newDish.photo ? URL.createObjectURL(newDish.photo) : null };

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...dishData, photo: dishData.photo || "" }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Couldn't add your snack!");
        return res.json();
      })
      .then((data) => {
        setDishes([...dishes, data]);
        setNewDish({ dish: "", restaurant: "", zip: "", review: "", rating: "", photo: null });
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  // Find snacks by ZIP or restaurant
  let filteredDishes = dishes;
  if (searchZip) {
    filteredDishes = filteredDishes.filter((dish) => dish.zip?.toString().includes(searchZip));
  }
  if (searchRestaurant) {
    filteredDishes = filteredDishes.filter((dish) => dish.restaurant?.toLowerCase().includes(searchRestaurant.toLowerCase()));
  }
  if (sortBy === "rating") {
    filteredDishes = [...filteredDishes].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "newest") {
    filteredDishes = [...filteredDishes].sort((a, b) => b.id - a.id);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-blue-600">🍴 FoodieTrust</h1>
      <p className="mb-6 text-gray-700">Find and share your favorite snacks!</p>

      {error && <p className="text-red-500 mb-4">{error}</p>}
      {loading && <p className="text-gray-500">Loading snacks...</p>}

      {/* Search for snacks */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by ZIP code"
          value={searchZip}
          onChange={(e) => setSearchZip(e.target.value)}
          className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          placeholder="Search by Restaurant"
          value={searchRestaurant}
          onChange={(e) => setSearchRestaurant(e.target.value)}
          className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Sort By</option>
          <option value="rating">⭐ Best Rated</option>
          <option value="newest">🆕 Newest</option>
        </select>
      </div>

      {/* Show snack list */}
      <div className="grid gap-6 mb-8">
        {filteredDishes.length > 0 ? (
          filteredDishes.map((dish) => (
            <div key={dish.id} className="p-5 border rounded-lg shadow-md bg-white hover:shadow-lg transition">
              <h2 className="text-xl font-semibold text-gray-800">{dish.dish}</h2>
              <p className="text-sm text-gray-600">{dish.restaurant} — {dish.zip}</p>
              <p className="mt-2 text-yellow-500">⭐ {dish.rating}/5</p>
              <p className="mt-2 italic text-gray-700">“{dish.review}”</p>
              {dish.photo && (
                <img
                  src={dish.photo}
                  alt={dish.dish}
                  className="mt-3 w-full h-40 object-cover rounded-lg"
                />
              )}
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center">No snacks found. Try another search!</p>
        )}
      </div>

      {/* Add a new snack */}
      <form onSubmit={addDish} className="grid gap-4 border p-6 rounded-lg bg-white shadow-md">
        <input
          type="text"
          placeholder="Snack name (like Taco)"
          value={newDish.dish}
          onChange={(e) => setNewDish({ ...newDish, dish: e.target.value })}
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <input
          type="text"
          placeholder="Restaurant (like Juanita’s)"
          value={newDish.restaurant}
          onChange={(e) => setNewDish({ ...newDish, restaurant: e.target.value })}
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <input
          type="text"
          placeholder="Zip code (like 12345)"
          value={newDish.zip}
          onChange={(e) => setNewDish({ ...newDish, zip: e.target.value })}
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="number"
          placeholder="Rating (1-5 stars)"
          value={newDish.rating}
          onChange={(e) => setNewDish({ ...newDish, rating: e.target.value })}
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          min="1"
          max="5"
          required
        />
        <textarea
          placeholder="Write a short review (like 'Yummy!')"
          value={newDish.review}
          onChange={(e) => setNewDish({ ...newDish, review: e.target.value })}
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setNewDish({ ...newDish, photo: e.target.files[0] })}
          className="p-3 border rounded-lg"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 disabled:bg-blue-300"
        >
          {loading ? "Adding..." : "➕ Add Snack"}
        </button>
      </form>
    </div>
  );
}

export default App;