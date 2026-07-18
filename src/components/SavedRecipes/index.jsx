import { useState } from "react";
import { Link } from "react-router-dom";
import FoodCard from "../FoodCard";

import "./index.css";

const SavedRecipes = () => {
  const [savedRecipes, setSavedRecipes] = useState(() => {
    const stored = JSON.parse(localStorage.getItem("party_menu_saved_recipes"));

    return Array.isArray(stored) ? stored : [];
  });

  const onRemoveRecipe = (id) => {
    const updatedRecipes = savedRecipes.filter((item) => item.id !== id);

    setSavedRecipes(updatedRecipes);

    localStorage.setItem(
      "party_menu_saved_recipes",
      JSON.stringify(updatedRecipes),
    );
  };

  return (
    <main className="saved-page">
      <div className="saved-container">
        <header className="saved-header">
          <div>
            <h1 className="saved-title">Saved Recipes</h1>

            <p>
              {savedRecipes.length}{" "}
              {savedRecipes.length === 1 ? "Recipe Saved" : "Recipes Saved"}
            </p>
          </div>

          <Link to="/" className="back-link" aria-label="Go back to menu">
            Back to Menu
          </Link>
        </header>

        {savedRecipes.length === 0 ? (
          <section className="empty-state">
            <h2>No saved recipes yet.</h2>

            <Link to="/" className="browse-btn">
              Browse the Menu
            </Link>
          </section>
        ) : (
          <section className="food-grid">
            {savedRecipes.map((item) => (
              <FoodCard
                key={item.id}
                itemDetails={item}
                isSavedPage
                onRemoveRecipe={onRemoveRecipe}
              />
            ))}
          </section>
        )}
      </div>
    </main>
  );
};

export default SavedRecipes;
