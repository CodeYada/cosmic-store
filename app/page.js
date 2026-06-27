

"use client";

import { useState } from "react";
import SpaceBackground from "../components/SpaceBackground";
import AIChat from "../components/AIChat";
const products = [
  { id: 1, name: "Nebula Hoodie", price: 49 },
  { id: 2, name: "Orbit Shoes", price: 89 },
  { id: 3, name: "Galaxy Watch", price: 129 },
];

export default function Home() {
  const [cart, setCart] = useState([]);

  const addToCart = (p) => setCart([...cart, p]);

  const checkout = async () => {
    const res = await fetch("/api/checkout", {
      method: "POST",
      body: JSON.stringify({ cart }),
    });

    const data = await res.json();
    window.location.href = data.url;
  };

  return (
    <main style={{ color: "white", textAlign: "center", paddingTop: 120 }}>
      <SpaceBackground />

      <h1>🌌 Cosmic Store</h1>

      <h3>Cart: {cart.length}</h3>

      {products.map((p) => (
        <div key={p.id} className="glass hoverLift" style={{ margin: 15, padding: 20 }}>
          <h3>{p.name}</h3>
          <p>${p.price}</p>

          <button onClick={() => addToCart(p)}>
            Add to Cart
          </button>
        </div>
      ))}

      <button onClick={checkout} className="glass" style={{ marginTop: 30, padding: 15 }}>
        Checkout 💳
      </button>
     <AIChat />

     </main>
  );
}
