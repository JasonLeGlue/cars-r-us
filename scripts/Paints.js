export const paintOptions = async () => {
  const response = await fetch("http://localhost:8088/paints");
  const paints = await response.json();
  let optionsHTML = `
    <select id="paints">
        <option value="0">Select a paint color</option>`;

  const divStringArray = paints.map((paint) => {
    return `<option value=${paint.id}>${paint.paint}</option>`;
  });

  optionsHTML += `${divStringArray.join("")}</select>`;
  return optionsHTML;
};
