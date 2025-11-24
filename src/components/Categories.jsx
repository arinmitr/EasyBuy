import React, { useContext } from "react";
import { ProductsContext } from "../context/ProductsContext";
import { SearchContext } from "../context/SearchContext";

export const CategoryFilter = React.memo(() => {
  const { categories } = useContext(ProductsContext);
  const { selectedCategory, setSelectedCategory, setSearchTerm } = useContext(SearchContext);

  return (
    <div className="categories-container">
      {categories.map(category => (
        <button
          key={category}
          onClick={() => {
            setSelectedCategory(category)
            setSearchTerm('')
        }}
          className={`category-${
            selectedCategory === category
              ? 'selected'
              : 'default'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
});