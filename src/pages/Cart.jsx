import React from "react";

export default function Cart({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (!cart.length) return <p>Votre panier est vide 😢</p>;

  return (
    <div>
      <h2>Panier</h2>
      <div className="row">
        {cart.map((item, idx) => (
          <div key={idx} className="col-sm-6 col-md-4 mb-3">
            <div className="card h-100">
              <img src={item.image} className="card-img-top" alt={item.name} style={{height: '200px', objectFit: 'cover'}} />
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <p className="card-text">{item.desc}</p>
                <p className="fw-bold text-primary">{item.price} MAD</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <h3 className="mt-3">Total: {total} MAD</h3>
    </div>
  );
}
