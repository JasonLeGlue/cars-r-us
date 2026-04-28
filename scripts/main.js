import { paintOptions } from "./Paints.js";
import { technologyOptions } from "./Technologies.js";
import { interiorOptions } from "./Interiors.js";
import { wheelOptions } from "./Wheels.js";
import { createButton } from "./CreateButton.js";
import { handleChoices } from "./changeListener.js";

const render = async () => {
  const paintChoice = await paintOptions();
  const technologyChoice = await technologyOptions();
  const interiorChoice = await interiorOptions();
  const wheelChoice = await wheelOptions();
  const submitButton = createButton();

  let html = `${paintChoice} ${interiorChoice} ${wheelChoice}
  ${technologyChoice} ${submitButton}`;

  const container = document.querySelector("#container");
  container.innerHTML = html;
};

render();
document.addEventListener("change", handleChoices);
document.addEventListener("newOrderCreated", (event) => {
  console.log("State of data has changed. Regenerating HTML...");
  render();
});
