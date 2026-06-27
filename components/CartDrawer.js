

"use client";

export default function CartDrawer({ open, setOpen, cart, checkout }) {
  const total = cart.reduce((a, b) => a + b.price, 0);

  return (
    <div style={{
      position: "fixed",
      top: 0,
      right: open ? 0 : "-100%",
      width: 300,
      height: "100vh",
      background: "rgba(0,0,0,0.85)",
      backdropFilter: "blur(20px)",
      transition: "0.4s",
      padding: 20
    }}>
      <h2>Cart</h2>

      {cart.map((i, idx) => (
        <div key={idx} className="glass" style={{ margin: 10, padding: 10 }}>
          {i.name} - ${i.price}
        </div>
      ))}

      <h3>Total: ${total}</h3>

      <button onClick={checkout}>Checkout 💳</button>
      <button onClick={() => setOpen(false)}>Close</button>
    </div>
  );
}
