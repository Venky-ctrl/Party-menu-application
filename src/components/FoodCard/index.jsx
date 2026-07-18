import { Link } from "react-router-dom";
import "./index.css";

const FoodCard = ({ itemDetails, isSavedPage = false, onRemoveRecipe }) => {
  const { id, image, category, name, description, servings, isVeg } =
    itemDetails;
  return (
    <Link to={`/menu/${id}`}>
      <article className="food-card">
        <div className="food-image-container">
          <img src={image} alt={name} className="food-image" />

          <span
            className={`food-badge ${isVeg ? "veg-badge" : "nonveg-badge"}`}
          >
            {isVeg ? "Veg" : "Non-Veg"}
          </span>
        </div>
        <div className="food-content">
          <span className="food-category">{category}</span>
          <h2 className="food-name">{name}</h2>
          <p className="food-description">{description}</p>
          <p className="food-servings">{servings}</p>
          {isSavedPage && (
            <button
              type="button"
              className="remove-btn"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onRemoveRecipe(id);
              }}
            >
              Remove
            </button>
          )}
        </div>
      </article>
    </Link>
  );
};

export default FoodCard;
