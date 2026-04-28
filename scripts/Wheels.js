export const wheelOptions = async () => {
  const response = await fetch("http://localhost:8088/wheels");
  const wheels = await response.json();

  const divStringArray = wheels.map((wheel) => {
    return `<option value=${wheel.id}>${wheel.wheel}</option>`;
  });

  const html = `<select id="wheels">
    <option value="0">Select a wheel option</option>
    ${divStringArray.join("")}
  </select>`;

  return html;
};
