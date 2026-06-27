

export default function Navbar() { 
  return (
    <div className="glass" style={{ 
      position: "fixed", top: 10, 
      left: 10, right: 10, padding: 
      15, display: "flex", 
      justifyContent: 
      "space-between", zIndex: 50
    }}>
      <b className="glow-text">COSMIC STORE</b>
      <span style={{ opacity: 0.7 }}>Shop • Universe • Cart</span>
    </div>
  );
}



<Navbar />
