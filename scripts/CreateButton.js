import { placeOrder } from "./TransientState.js";

const handleOrderCreation = (clickEvent) => {
  if (clickEvent.target.id === "submit-button") {
    console.log("Button clicked");
    placeOrder();
  }
};

export const createButton = () => {
  document.addEventListener("click", handleOrderCreation);

  return `<button id="submit-button">Submit</button>`;
};
