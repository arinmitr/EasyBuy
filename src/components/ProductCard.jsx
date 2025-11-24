import React from "react";
import "./ProductCard.css"

export const ProductCard = React.memo(({ product }) => {

  return (
    <div className="card">
      <h3 className="title">{product.name}</h3>
      <div className="price-row">
        <div>
          <div className="price">${product.price}</div>
        </div>
        <div className="badge instock">{product.inStock ? "In stock" : "Out of stock"}</div>
      </div>
        <div className="rating">
          Rating <span className="muted">{product.rating}</span>
        </div>

    </div>
  );
});