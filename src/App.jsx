import { useState } from "react";
import ProductList from "./components/ProductList";

export default function App() {
  const [showProducts, setShowProducts] = useState(true);
  const [name, setName] = useState("");

  function handleToggleProducts() {
    setShowProducts((prev) => !prev);
  }

  function handleNameChange(e) {
    setName(e.target.value);
  }

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "60px auto",
        padding: "24px",
      }}
    >
      <h1
        style={{
          marginBottom: "24px",
          color: "#c2185b",
        }}
      >
        React Product Dashboard
      </h1>

      <button
        onClick={handleToggleProducts}
        style={{
          backgroundColor: "#f199b3",
          color: "#fff",
          border: "none",
          padding: "10px 18px",
          borderRadius: "8px",
          cursor: "pointer",
          marginBottom: "16px",
        }}
      >
        {showProducts ? "Hide Products" : "Show Products"}
      </button>

      <div style={{ marginBottom: "12px" }}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={handleNameChange}
          style={{
            width: "100%",
            padding: "10px",
            boxSizing: "border-box",
            borderRadius: "6px",
            border: "1px solid #f199b3",
          }}
        />
      </div>

      <p
        style={{
          marginBottom: "24px",
          color: "#ad1457",
          fontWeight: "500",
        }}
      >
        Hello{name && ","} {name}
      </p>

      {showProducts && <ProductList />}
    </div>
  );
}
