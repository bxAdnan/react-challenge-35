import { useState } from "react";

const initialProducts = [
  { id: 0, name: "Baklawa", count: 1 },
  { id: 1, name: "Cheese", count: 5 },
  { id: 2, name: "Spaghetti", count: 2 },
];

export default function App() {
  const [products, setProducts] = useState(initialProducts);

  function handleIncreaseClick(productId) {
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === productId
          ? { ...product, count: product.count + 1 }
          : product
      )
    );
  }

  function handleDecreaseClick(productId) {
    setProducts((prevProducts) =>
      prevProducts
        .map((product) =>
          product.id === productId
            ? { ...product, count: product.count - 1 }
            : product
        )
        .filter((product) => product.count > 0)
    );
  }

  function handleResetClick() {
    setProducts(initialProducts);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#111111",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "24px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "480px",
          backgroundColor: "#ffffff",
          color: "#111111",
          borderRadius: "16px",
          border: "3px solid #ff4d8d",
          padding: "24px",
          boxShadow: "0 12px 30px rgba(0, 0, 0, 0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          <h1 style={{ margin: 0, fontSize: "22px" }}>
            Challenge 35: Array State
          </h1>
          <button
            type="button"
            onClick={handleResetClick}
            style={{
              padding: "6px 12px",
              borderRadius: "8px",
              border: "2px solid #111111",
              backgroundColor: "#111111",
              color: "#ffffff",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Reset
          </button>
        </div>

        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {products.map((product) => (
            <li
              key={product.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: "#fff0f6",
                border: "1.5px solid #ff4d8d",
                borderRadius: "12px",
                padding: "12px 16px",
                marginBottom: "12px",
              }}
            >
              <div>
                <strong style={{ fontSize: "16px" }}>{product.name}</strong>
                <span
                  style={{
                    marginInlineStart: "10px",
                    backgroundColor: "#111111",
                    color: "#ff4d8d",
                    borderRadius: "999px",
                    padding: "2px 10px",
                    fontSize: "13px",
                    fontWeight: 700,
                  }}
                >
                  {product.count}
                </span>
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  onClick={() => handleIncreaseClick(product.id)}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    border: "2px solid #111111",
                    backgroundColor: "#ff4d8d",
                    color: "#ffffff",
                    fontWeight: 800,
                    fontSize: "18px",
                    cursor: "pointer",
                  }}
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => handleDecreaseClick(product.id)}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    border: "2px solid #111111",
                    backgroundColor: "#ffffff",
                    color: "#111111",
                    fontWeight: 800,
                    fontSize: "18px",
                    cursor: "pointer",
                  }}
                >
                  -
                </button>
              </div>
            </li>
          ))}
        </ul>

        {products.length === 0 && (
          <p style={{ textAlign: "center", color: "#666666", margin: "12px 0 0 0" }}>
            All items were removed. Click Reset to restore.
          </p>
        )}
      </div>
    </div>
  );
}
