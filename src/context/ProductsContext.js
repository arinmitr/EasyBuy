import { createContext } from "react";
import { products } from "../data/Products";

export const ProductsContext = createContext(null);

export const ProductsProvider = ({ children }) => {

  const categories =  new Set(products.map(p => p.category)) 
  const productsInfo = {
    products: products,
    categories: ['All', ...categories],
  }

  return (
    <ProductsContext.Provider value={productsInfo}>
      {children}
    </ProductsContext.Provider>
  );
}