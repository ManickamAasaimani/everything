import React from "react";

function Reduce() {

  const cart = [
    { id: 1, name: "Rice", price: 100 },
    { id: 2, name: "Wheat", price: 200 },
    { id: 3, name: "Corn", price: 150 }
  ];

  const totalPrice = cart.reduce((total, item) => {
    return total + item.id;
  }, 0);

  return (
    <div>
      <h2>Total Price: ₹{totalPrice}</h2>
    </div>
  );
}

export default Reduce;