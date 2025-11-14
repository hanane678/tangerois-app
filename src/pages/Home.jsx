import React from "react";
import { Link } from "react-router-dom";

const categories = [
  { id: 1, name: "Électroménager", icon: "🏠" },
  { id: 2, name: "Cuisine", icon: "🍳" },
  { id: 3, name: "Image & Son", icon: "📺" },
  { id: 4, name: "Téléphonie & High-Tech", icon: "📱" },
  { id: 5, name: "Climatisation & Chauffage", icon: "❄️" },
  { id: 6, name: "Beauté & Soin", icon: "💄" },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <div className="p-5 rounded bg-primary text-light text-center mb-5 shadow-lg">
        <h1>Bienvenue sur Tangerois.ma</h1>
        <p className="lead">Achetez vos appareils électroménagers en toute confiance</p>
        <Link to="/products" className="btn btn-warning fw-bold">Voir tous les produits</Link>
      </div>

      {/* Categories */}
      <h3 className="mb-4 text-center">Nos catégories</h3>
      <div className="row">
        {categories.map(c => (
          <div key={c.id} className="col-sm-6 col-md-4 mb-4">
            <Link to={`/products?category=${encodeURIComponent(c.name)}`} className="text-decoration-none">
              <div className="card h-100 category-card text-center shadow-sm p-3">
                <div style={{ fontSize: '3rem' }}>{c.icon}</div>
                <h5 className="card-title mt-2 text-dark">{c.name}</h5>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
