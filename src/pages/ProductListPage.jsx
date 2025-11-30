import React from "react";
import { plants } from "../data/plants";
import PlantCard from "../components/plantcard.jsx";
export default function ProductListPage() {
  // Group plants by category
  const categories = plants.reduce((acc, plant) => {
    if (!acc[plant.category]) {
      acc[plant.category] = [];
    }
    acc[plant.category].push(plant);
    return acc;
  }, {});

  return (
    <main style={{ padding: "2rem" }}>
      <h2>Shop Houseplants</h2>

      {Object.entries(categories).map(([category, plantsInCat]) => (
        <section key={category} style={{ marginBottom: "2rem" }}>
          <h3>{category}</h3>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            {plantsInCat.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
