export const interiorOptions = async () => {
  const response = await fetch("http://localhost:8088/interiors");
  const interiors = await response.json();

  const divStringArray = interiors.map((interior) => {
    return `<option value="${interior.id}">${interior.interior}</option>`;
  });

  const optionsHTML = `<select id="interiors">
    <option value="0">Select an interior option</option>
    ${divStringArray.join("")}
  </select>`;

  return optionsHTML;
};
