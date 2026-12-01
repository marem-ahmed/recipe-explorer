import { Link } from "react-router-dom";

function RecipeCard({ category }) {
  return (
    <Link to={`/categories/${category.strCategory}`}>
      <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer">
        <img
          src={category.strCategoryThumb}
          alt={category.strCategory}
          className="w-full h-56 object-cover"
        />

        <div className="p-4">
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            {category.strCategory}
          </h3>

          <p className="text-gray-500 text-sm line-clamp-3">
            {category.strCategoryDescription}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default RecipeCard;
