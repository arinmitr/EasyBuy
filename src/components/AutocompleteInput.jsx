
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { ProductsContext } from "../context/ProductsContext";
import { SearchContext } from "../context/SearchContext";
import { useDebounce } from "../hooks/useDebounce";
export const AutocompleteInput = () => {
  const { products } = useContext(ProductsContext);
  const { setSearchTerm, setSelectedProduct } = useContext(SearchContext);
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const debouncedInput = useDebounce(inputValue, 500);

  useEffect(() => {
    setSearchTerm(debouncedInput);
  }, [debouncedInput]);

  const suggestions = useMemo(() => {
    if (!inputValue.trim()) return [];
    const term = inputValue.toLowerCase();
    return products
      .filter(p => p.name.toLowerCase().includes(term))
      .slice(0, 5);
  }, [inputValue, products]);

  const handleInputChange = useCallback((e) => {
    const value = e.target.value;
    setInputValue(value);
    setShowSuggestions(true);
  }, []);


  const handleSuggestionClick = (product) => {
    setInputValue(product.name);
    setSearchTerm(product.name);
    setShowSuggestions(false);
    setSelectedProduct(product);
  }

  return (
    <div className="autocomplete-container">
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder="Search products..."
      />
      
      {showSuggestions && suggestions.length > 0 && (
        <div className="suggestions-container">
          {suggestions.map((product) => (
            <button
              key={product.id}
              onClick={() => handleSuggestionClick(product)}
            >
              <div>{product.name}</div>
              <div>{product.category} • ${product.price}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
