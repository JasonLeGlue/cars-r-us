import {
  setInteriorChoice,
  setPaintChoice,
  setTechnologyChoice,
  setWheelChoice,
} from "./TransientState.js";

export const handleChoices = (event) => {
  if (event.target.name === "interiors") {
    setInteriorChoice(event.target.value);
  } else if (event.target.name === "paints") {
    setPaintChoice(event.target.value);
  } else if (event.target.name === "technologies") {
    setTechnologyChoice(event.target.value);
  } else if (event.target.name === "wheels") {
    setWheelChoice(event.target.value);
  }
};
