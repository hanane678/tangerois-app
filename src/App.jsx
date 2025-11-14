import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => setCart(prev => [...prev, product]);

  return (
    <div className="app" style={{ background: '#f4f6f8', minHeight: '100vh' }}>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow sticky-top">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">Tangerois.ma</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/products">Produits</Link></li>
              <li className="nav-item">
                <Link className="nav-link" to="/cart">
                  Panier <span className="badge bg-warning text-dark">{cart.length}</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main */}
      <main className="container my-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-light text-center py-4 mt-5">
        <p className="mb-1">© {new Date().getFullYear()} Tangerois.ma</p>
        <small>Site e-commerce moderne & responsive</small>
      </footer>
    </div>
  );
}
