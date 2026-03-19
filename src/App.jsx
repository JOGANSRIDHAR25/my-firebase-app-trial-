import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "100px", fontFamily: "sans-serif" }}>
      <h1>Simple Counter</h1>
      <p style={{ fontSize: "48px", margin: "20px 0" }}>{count}</p>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button onClick={() => setCount(count - 1)} style={btnStyle}>−</button>
        <button onClick={() => setCount(0)} style={{ ...btnStyle, background: "#888" }}>Reset</button>
        <button onClick={() => setCount(count + 1)} style={btnStyle}>+</button>
      </div>
    </div>
  );
}

const btnStyle = {
  
  padding: "12px 24px",
  fontSize: "20px",
  background: "#4f46e5",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",

};
