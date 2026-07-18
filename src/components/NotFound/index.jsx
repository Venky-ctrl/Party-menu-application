import { Link } from "react-router-dom";

import "./index.css";

const NotFound = () => {
  const token = localStorage.getItem("party_menu_token");

  return (
    <main className="not-found-page">
      <div className="not-found-container">
        <h1 className="error-code">404</h1>
        <h2>Page Not Found</h2>
        <Link to={token ? "/" : "/signin"} className="home-btn">
          {token ? "Back to Menu" : "Go to Sign In"}
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
