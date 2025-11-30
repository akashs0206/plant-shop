import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../redux/cartSlice";

export default function Header() {
  const cartCount = useSelector(selectCartCount);
  const location = useLocation();

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "1rem 2rem",
        alignItems: "center",
        borderBottom: "1px solid #ddd",   // ✅ fixed here
      }}
    >
      <h1 style={{ margin: 0 }}>GreenLeaf Houseplants</h1>

      <nav style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <Link
          to="/"
          style={{ textDecoration: location.pathname === "/" ? "underline" : "none" }}
        >
          Home
        </Link>

        <Link
          to="/products"
          style={{
            textDecoration: location.pathname.startsWith("/products")
              ? "underline"
              : "none",
          }}
        >
          Shop
        </Link>

        <Link
          to="/cart"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.25rem",
            textDecoration: location.pathname.startsWith("/cart")
              ? "underline"
              : "none",
          }}
        >
          🛒 <span>{cartCount}</span>
        </Link>
      </nav>
    </header>
  );
}
