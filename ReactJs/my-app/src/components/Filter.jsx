import React from "react";

function Filter() {

  const products = [
    { id: 1, name: "Rice", available: true },
    { id: 2, name: "Wheat", available: false },
    { id: 3, name: "Corn", available: true }
  ];

  const availableProducts = products.filter(product => product.available);

  return (
    <div>
      <h2>Available Products</h2>
      <ul>
        {availableProducts.map(product => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Filter;