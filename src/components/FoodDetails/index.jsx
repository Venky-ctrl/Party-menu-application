import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FaCheck } from "react-icons/fa";

import menuData from "../../data/menuData";

import "./index.css";

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const foodItem = menuData.find((item) => item.id === Number(id));

  const [isSaved, setIsSaved] = useState(() => {
    if (!foodItem) {
      return false;
    }
    const savedRecipes =
      JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [];

    return savedRecipes.some((item) => item.id === foodItem.id);
  });

  if (!foodItem) {
    return (
      <main className="food-detail-page">
        <h1 className="not-found">Food Item Not Found</h1>
      </main>
    );
  }

  const {
    image,
    name,
    category,
    description,
    fullDescription,
    servings,
    ingredients,
    isVeg,
  } = foodItem;

  const onClickBack = () => {
    navigate("/");
  };

  const onClickSaveRecipe = () => {
    const savedRecipes =
      JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [];

    const alreadySaved = savedRecipes.some((item) => item.id === foodItem.id);

    if (!alreadySaved) {
      savedRecipes.push(foodItem);

      localStorage.setItem(
        "party_menu_saved_recipes",
        JSON.stringify(savedRecipes),
      );

      setIsSaved(true);
    }
  };

  return (
    <main className="food-detail-page">
      <div className="food-detail-container">
        <div className="top-buttons">
          <button type="button" className="back-btn" onClick={onClickBack}>
            ← Back to Menu
          </button>
          <div>
            <Link to="/saved-recipes" className="saved-recipes-btn">
              Saved Recipes
            </Link>
            <button
              type="button"
              className={isSaved ? "saved-btn" : "save-btn"}
              onClick={onClickSaveRecipe}
              disabled={isSaved}
            >
              {isSaved ? (
                <>
                  <FaCheck />
                  <span>Saved</span>
                </>
              ) : (
                "Save Recipe"
              )}
            </button>
          </div>
        </div>

        <section className="food-detail-card">
          <img src={image} alt={name} className="detail-image" />
          <div className="detail-content">
            <div className="badge-container">
              <span className="category-badge">{category}</span>
              <span className={isVeg ? "veg-badge" : "nonveg-badge"}>
                {isVeg ? "Veg" : "Non-Veg"}
              </span>
            </div>
            <h1 className="detail-title">{name}</h1>
            <p className="detail-servings">{servings}</p>
            <p className="detail-description">{description}</p>
            <p className="detail-full-description">{fullDescription}</p>
          </div>
        </section>

        <section className="ingredients-card">
          <h2>Ingredients</h2>
          <ul className="ingredients-list">
            {ingredients.map((ingredient) => (
              <li key={ingredient.name} className="ingredient-item">
                <span>{ingredient.name}</span>
                <span>{ingredient.quantity}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
};

export default FoodDetails;
