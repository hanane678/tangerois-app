import React from "react";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="card h-100 product-card shadow-sm">
      <img
        src={product.image}
        className="card-img-top"
        alt={product.name}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">{product.desc}</p>
        <p className="fw-bold text-primary">{product.price} MAD</p>
        <button className="btn btn-primary mt-auto" onClick={() => addToCart(product)}>Ajouter au panier</button>
      </div>
    </div>
  );
}
