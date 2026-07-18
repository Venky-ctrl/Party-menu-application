import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import "./index.css";

const Login = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("party_menu_token");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showError, setShowError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (token) {
    return <Navigate to="/" replace />;
  }

  const onSubmitSuccess = (token, user) => {
    localStorage.setItem("party_menu_token", token);
    localStorage.setItem("party_menu_user", JSON.stringify(user));

    navigate("/", { replace: true });
  };

  const onSubmitFailure = (message) => {
    setShowError(true);
    setErrorMsg(message);
  };

  const onSubmitForm = async (event) => {
    event.preventDefault();

    setShowError(false);
    setIsLoading(true);

    const userDetails = {
      email,
      password,
    };

    const url = "https://serverless-api-teal.vercel.app/api/auth/signin";

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userDetails),
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();

      if (response.ok && data.success) {
        onSubmitSuccess(data.data.token, data.data.user);
      } else {
        onSubmitFailure(data.message);
        setIsLoading(false);
      }
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <header className="login-header">
          <img src="/logo.png" alt="Party Menu Logo" className="login-logo" />

          <h1>Party Menu</h1>

          <p>Sign in to explore our delicious menu</p>
        </header>

        {showError && <p className="error-message">{errorMsg}</p>}

        <form className="login-form" onSubmit={onSubmitForm}>
          <div className="form-group">
            <label htmlFor="email">Email</label>

            <input
              id="email"
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </section>
    </main>
  );
};

export default Login;
