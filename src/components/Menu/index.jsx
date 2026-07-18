import { useState } from "react";
import Header from "../Header";
import menuData from "../../data/menuData";
import FoodCard from "../FoodCard";

import "./index.css";

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDiet, setSelectedDiet] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const filteredItems = menuData.filter((item) => {
    const categoryMatch =
      selectedCategory === "All" || item.category === selectedCategory;

    const dietMatch =
      selectedDiet === "All" ||
      (selectedDiet === "Veg" ? item.isVeg : !item.isVeg);

    const searchMatch = item.name
      .toLowerCase()
      .includes(searchInput.toLowerCase());

    return categoryMatch && dietMatch && searchMatch;
  });

  return (
    <main className="menu-page">
      <div className="menu-container">
        <Header />

        <section className="filter-section">
          <div className="filter-group">
            <p className="filter-title">Category</p>

            <div className="filter-options">
              <button
                className={selectedCategory === "All" ? "active" : ""}
                onClick={() => setSelectedCategory("All")}
              >
                All
              </button>

              <button
                className={selectedCategory === "starter" ? "active" : ""}
                onClick={() => setSelectedCategory("starter")}
              >
                Starter
              </button>

              <button
                className={selectedCategory === "main" ? "active" : ""}
                onClick={() => setSelectedCategory("main")}
              >
                Main
              </button>

              <button
                className={selectedCategory === "sides" ? "active" : ""}
                onClick={() => setSelectedCategory("sides")}
              >
                Sides
              </button>

              <button
                className={selectedCategory === "desert" ? "active" : ""}
                onClick={() => setSelectedCategory("desert")}
              >
                Desert
              </button>
            </div>
          </div>

          <div className="filter-group">
            <p className="filter-title">Diet</p>

            <div className="filter-options">
              <button
                className={selectedDiet === "All" ? "active" : ""}
                onClick={() => setSelectedDiet("All")}
              >
                All
              </button>

              <button
                className={selectedDiet === "Veg" ? "active" : ""}
                onClick={() => setSelectedDiet("Veg")}
              >
                Veg
              </button>

              <button
                className={selectedDiet === "Non-Veg" ? "active" : ""}
                onClick={() => setSelectedDiet("Non-Veg")}
              >
                Non-Veg
              </button>
            </div>
          </div>

          <div className="search-container">
            <input
              type="search"
              placeholder="Search recipes..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  setSearchInput(searchText);
                }
              }}
            />
            <button type="button" onClick={() => setSearchInput(searchText)}>
              Search
            </button>
          </div>
        </section>

        <p className="items-count">
          {filteredItems.length} {filteredItems.length === 1 ? "Item" : "Items"}{" "}
          Found
        </p>

        {filteredItems.length === 0 ? (
          <p className="no-results">No dishes found. Try different filters.</p>
        ) : (
          <section className="food-grid">
            {filteredItems.map((item) => (
              <FoodCard key={item.id} itemDetails={item} />
            ))}
          </section>
        )}
      </div>
    </main>
  );
};

export default Menu;
