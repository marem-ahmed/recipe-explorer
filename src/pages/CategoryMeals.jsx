import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function CategoryMeals() {
  const { categoryName } = useParams();

  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    axios
      .get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`,
      )
      .then((response) => {
        setMeals(response.data.meals || []);
      })
      .catch((error) => {
        setError("Failed to fetch meals");
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [categoryName]);

  return (
    <section className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          {categoryName} Recipes
        </h1>

        <p className="text-gray-500 mb-10">
          Discover delicious {categoryName} recipes.
        </p>

        {loading && <p className="text-orange-500 text-xl">Loading meals...</p>}

        {error && <p className="text-red-500">{error}</p>}

        {!loading && !error && meals.length === 0 && <p>No meals found.</p>}

        {!loading && !error && meals.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {meals.map((meal) => (
              <div
                key={meal.idMeal}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
              >
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="w-full h-64 object-cover"
                />

                <div className="p-5">
                  <h2 className="text-lg font-bold text-gray-800">
                    {meal.strMeal}
                  </h2>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default CategoryMeals;
