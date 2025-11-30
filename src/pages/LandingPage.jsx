import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <main
      style={{
        minHeight: "80vh",
        backgroundImage: "url('/plants-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(255,255,255,0.9)",
          padding: "2rem",
          borderRadius: "1rem",
          maxWidth: "500px",
          textAlign: "center",
        }}
      >
        <h2>GreenLeaf Houseplants</h2>

        <p>
          We bring fresh, easy-to-care houseplants right to your home. From
          low-light plants to bright tropicals, GreenLeaf helps you build your
          own indoor jungle.
        </p>

        <Link to="/products">
          <button
            style={{
              padding: "0.75rem 1.5rem",
              borderRadius: "999px",
              border: "none",
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            Get Started
          </button>
        </Link>
      </div>
    </main>
  );
}
