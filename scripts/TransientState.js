let transientState = {
  id: 0,
  paintId: 0,
  interiorId: 0,
  technologyId: 0,
  wheelId: 0,
};

export const setPaintChoice = (choice) => {
  transientState.paintId = choice;
  console.log("paint choice changed");
};
export const setInteriorChoice = (choice) => {
  transientState.interiorId = choice;
  console.log("interior choice changed");
};
export const setTechnologyChoice = (choice) => {
  transientState.technologyId = choice;
  console.log("technology choice changed");
};
export const setWheelChoice = (choice) => {
  transientState.wheelId = choice;
  console.log("wheel choice changed");
};

export const placeOrder = async () => {
  const postOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(transientState),
  };

  if (
    transientState.paintId != 0 &&
    transientState.interiorId != 0 &&
    transientState.technologyId != 0 &&
    transientState.wheelId != 0
  ) {
    const response = await fetch("http://localhost:8088/orders", postOptions);
  }

  const newOrderEvent = new CustomEvent("newOrderCreated");
  document.dispatchEvent(newOrderEvent);
};
