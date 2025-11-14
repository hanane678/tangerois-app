import React from "react";
import ProductCard from "../components/ProductCard";
import { useSearchParams } from "react-router-dom";

const products = [
  {
    name: "Frigo Samsung",
    category: "Électroménager",
    desc: "Frigo 300L",
    price: 4500,
    image: "https://m.media-amazon.com/images/I/51k6lvIVvYL._AC_UF1000,1000_QL80_.jpg"
  },
  {
    name: "Machine à laver LG 7kg",
    category: "Électroménager",
    desc: "Lavage intelligent",
    price: 3200,
    image: "https://m.media-amazon.com/images/I/61YIU9sEWJL._AC_UF1000,1000_QL80_.jpg"
  },
  {
    name: "Climatiseur Whirlpool 12000 BTU",
    category: "Électroménager",
    desc: "Refroidissement rapide",
    price: 3800,
    image: "https://m.media-amazon.com/images/I/51ZxFQz-hUL._AC_UF1000,1000_QL80_.jpg"
  },

  {
    name: "TV LG 42''",
    category: "Image & Son",
    desc: "Full HD LED",
    price: 3000,
    image: "https://i5.walmartimages.com/asr/b43c2139-50e9-4aec-b524-396dae717c12.43bb3d155075055b8bca99724c5ed396.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF"
  },
  {
    name: "TV Samsung 55'' 4K",
    category: "Image & Son",
    desc: "Ultra HD Smart TV",
    price: 5500,
    image: "https://m.media-amazon.com/images/I/91p8ieAqTWL._AC_UF894,1000_QL80_.jpg"
  },
  {
    name: "Barre de son Sony",
    category: "Image & Son",
    desc: "Dolby Audio 120W",
    price: 1200,
    image: "https://m.media-amazon.com/images/I/51WZ-8GN1UL._AC_.jpg"
  },

  {
    name: "Machine à café expresso",
    category: "Cuisine",
    desc: "Café expresso",
    price: 800,
    image: "https://www.bfmtv.com/comparateur/wp-content/uploads/2020/02/Avantages-machine-expresso-300x300.jpg"
  },
  {
    name: "Mixeur Moulinex",
    category: "Cuisine",
    desc: "600W, 2 vitesses",
    price: 250,
    image: "https://m.media-amazon.com/images/I/61m7H2zYhzL._AC_UF1000,1000_QL80_.jpg"
  },
  {
    name: "Micro-ondes Panasonic",
    category: "Cuisine",
    desc: "20L — Décongélation rapide",
    price: 700,
    image: "https://m.media-amazon.com/images/I/71vYdK4C2tL._AC_UF1000,1000_QL80_.jpg"
  },

  {
    name: "Laptop HP 15\"",
    category: "Informatique",
    desc: "i5 • 8Go RAM • 256Go SSD",
    price: 5500,
    image: "https://m.media-amazon.com/images/I/71xA5xRK1-L._AC_UF1000,1000_QL80_.jpg"
  },
  {
    name: "Clavier Logitech",
    category: "Informatique",
    desc: "Sans fil",
    price: 150,
    image: "https://m.media-amazon.com/images/I/61+lWgxv7XL._AC_UF1000,1000_QL80_.jpg"
  },
  {
    name: "Écran Dell 24\"",
    category: "Informatique",
    desc: "Full HD 75Hz",
    price: 1200,
    image: "https://m.media-amazon.com/images/I/71mLypMwHCL._AC_UF1000,1000_QL80_.jpg"
  },
  {
    name: "iPhone 13",
    category: "Téléphonie",
    desc: "128Go — Bleu",
    price: 6800,
    image: "https://m.media-amazon.com/images/I/71GLMJ7TQiL._AC_UF894,1000_QL80_.jpg"
  },
  {
    name: "Samsung Galaxy A34",
    category: "Téléphonie",
    desc: "128Go — 5G",
    price: 3200,
    image: "https://m.media-amazon.com/images/I/71U7lGLrumL._AC_UF1000,1000_QL80_.jpg"
  },
  {
    name: "Xiaomi Redmi Note 12",
    category: "Téléphonie",
    desc: "6Go / 128Go",
    price: 2100,
    image: "https://m.media-amazon.com/images/I/71VLaVCq8JL._AC_UF894,1000_QL80_.jpg"
  }
];

export default function Products({ addToCart }) {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get("category");
  const filteredProducts = categoryFilter
    ? products.filter(p => p.category === categoryFilter)
    : products;

  return (
    <div>
      <h2 className="mb-4">{categoryFilter ? `Produits: ${categoryFilter}` : "Nos Produits"}</h2>
      <div className="row">
        {filteredProducts.map((p, idx) => (
          <div key={idx} className="col-sm-6 col-md-4 mb-4">
            <ProductCard product={p} addToCart={addToCart} />
          </div>
        ))}
        {filteredProducts.length === 0 && <p>Aucun produit dans cette catégorie 😢</p>}
      </div>
    </div>
  );
}
