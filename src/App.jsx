import { Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Menu from "./components/Menu";
import ProtectedRoute from "./components/ProtectedRoute";
import FoodDetails from "./components/FoodDetails";
import SavedRecipes from "./components/SavedRecipes";
import NotFound from "./components/NotFound";

const App = () => (
  <Routes>
    <Route path="/signin" element={<Login />} />
    <Route
      path="/"
      element={
        <ProtectedRoute>
          <Menu />
        </ProtectedRoute>
      }
    />
    <Route path="/menu/:id" element={<FoodDetails />} />
    <Route path="/saved-recipes" element={<SavedRecipes />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default App;
