import React from "react";
import { Car } from "./models/Car";

const App: React.FC = () => {
  // Create a Car instance
  const myCar = new Car("Toyota", "Corolla", 2022);

  const startCar = () => {
    myCar.start();
    alert("Car engine started! Check the console.");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🚗 Vehicle App</h1>

      <p><strong>Make:</strong> {myCar.make}</p>
      <p><strong>Model:</strong> {myCar.model}</p>
      <p><strong>Year:</strong> {myCar.year}</p>

      <button
        onClick={startCar}
        style={{
          padding: "10px 15px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Start Car
      </button>
    </div>
  );
};

export default App;
