
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";

export default function PlantCard({ plant }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const isInCart = Boolean(cartItems[plant.id]);

  const handleAdd = () => {
    if (!isInCart) {
      dispatch(addToCart(plant));
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "0.75rem",
        padding: "1rem",
        textAlign: "center",
        width: "200px",
      }}
    >
      <img
        src={plant.image}
        alt={plant.name}
        style={{ width: "100%", borderRadius: "0.5rem" }}
      />
      <h3>{plant.name}</h3>
      <p>₹{plant.price}</p>

      <button
        onClick={handleAdd}
        disabled={isInCart}
        style={{
          padding: "0.5rem 1rem",
          borderRadius: "999px",
          border: "none",
          cursor: isInCart ? "not-allowed" : "pointer",
          opacity: isInCart ? 0.6 : 1,
        }}
      >
        {isInCart ? "Added" : "Add to Cart"}
      </button>
    </div>
  );
}
