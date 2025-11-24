import React, { useContext, useMemo } from "react";
import { ProductsContext } from "../context/ProductsContext";
import { SearchContext } from "../context/SearchContext";
import { ProductCard } from "./ProductCard";

export const ProductList = React.memo(() => {
  const { products } = useContext(ProductsContext);
  const { searchTerm, selectedCategory } = useContext(SearchContext);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  if (filteredProducts.length === 0) {
    return (
      <div>
        <p>No products found</p>
      </div>
    );
  }

  return (
    <div className="productlist-container">
      {filteredProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
});