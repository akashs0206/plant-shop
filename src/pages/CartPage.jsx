import { useSelector, useDispatch } from "react-redux";
import {
  selectCartItems,
  selectCartCount,
  selectCartTotal,
  increaseQty,
  decreaseQty,
  removeFromCart,
} from "../redux/cartSlice";
import { Link } from "react-router-dom";

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalItems = useSelector(selectCartCount);
  const totalCost = useSelector(selectCartTotal);

  return (
    <main style={{ padding: "2rem" }}>
      <h2>Your Cart</h2>

      <p>Total items: {totalItems}</p>
      <p>Total cost: ₹{totalCost}</p>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                border: "1px solid #ddd",
                padding: "0.75rem",
                borderRadius: "0.75rem",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: "80px", borderRadius: "0.5rem" }}
              />

              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0 }}>{item.name}</h3>
                <p style={{ margin: 0 }}>₹{item.price} each</p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
              </div>

              <p style={{ width: "90px", textAlign: "right" }}>
                ₹{item.quantity * item.price}
              </p>

              <button onClick={() => dispatch(removeFromCart(item.id))}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: "2rem", display: "flex", gap: "1rem" }}>
        <button
          onClick={() => alert("Checkout Coming Soon!")}
          disabled={items.length === 0}
        >
          Checkout
        </button>

        <Link to="/products">
          <button>Continue Shopping</button>
        </Link>
      </div>
    </main>
  );
}
