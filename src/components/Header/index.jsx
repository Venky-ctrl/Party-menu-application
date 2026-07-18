import { Link, useNavigate } from "react-router-dom";

import "./index.css";

const Header = () => {
  const navigate = useNavigate();

  const savedRecipes =
    JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [];

  const user = JSON.parse(localStorage.getItem("party_menu_user")) || {};

  const onClickLogout = () => {
    localStorage.removeItem("party_menu_user");
    localStorage.removeItem("party_menu_token");

    navigate("/signin", { replace: true });
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="header-title">Party Menu</h1>
        <p className="header-subtitle">Welcome, {user.name || "User"}</p>
      </div>

      <nav className="header-actions" aria-label="Main Navigation">
        <Link to="/saved-recipes" className="saved-btn">
          Saved Recipes
          <span className="saved-count">{savedRecipes.length}</span>
        </Link>

        <button type="button" className="logout-btn" onClick={onClickLogout}>
          Logout
        </button>
      </nav>
    </header>
  );
};

export default Header;
