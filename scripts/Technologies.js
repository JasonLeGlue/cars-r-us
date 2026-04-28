export const technologyOptions = async () => {
  const response = await fetch("http://localhost:8088/technologies");
  const technologies = await response.json();

  const divStringArray = technologies.map((technology) => {
    return `<option value="${technology.id}">${technology.technology}</option>`;
  });

  const optionsHTML = `<select id="technologies">
    <option value="0">Select a technology option</option>
    ${divStringArray.join("")}
  </select>`;

  return optionsHTML;
};
