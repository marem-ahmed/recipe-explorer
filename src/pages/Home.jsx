import { useEffect, useState } from "react";
import axios from "axios";

import RecipeCard from "../Components/RecipeCard";

function Home() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await axios.get(
          "https://www.themealdb.com/api/json/v1/1/categories.php",
        );

        setCategories(response.data.categories);
      } catch (error) {
        setError("Failed to fetch categories");
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    fetchCategories();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-orange-50 px-6 py-20">
        <div className="container mx-auto text-center">
          <span className="text-orange-500 font-semibold tracking-wide">
            DISCOVER DELICIOUS RECIPES
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mt-4 mb-6">
            Cook Something
            <span className="text-orange-500"> Amazing</span>
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Discover delicious recipes from around the world and find your next
            favorite meal.
          </p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="mb-10">
          <p className="text-orange-500 font-semibold">EXPLORE</p>

          <h2 className="text-3xl font-bold text-gray-800 mt-2">
            Recipe Categories
          </h2>

          <p className="text-gray-500 mt-3">
            Choose your favorite category and discover amazing meals.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-orange-500 text-xl">
            Loading Categories...
          </p>
        )}

        {/* Error */}
        {error && <p className="text-center text-red-500">{error}</p>}

        {/* Categories */}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((category) => (
              <RecipeCard key={category.idCategory} category={category} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;
