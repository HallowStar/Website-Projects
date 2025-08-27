// Fetch Data from funfact.json

document.addEventListener("DOMContentLoaded", () => {
  fetch("../JSON/funfact.json")
    .then((response) => response.json())
    .then((jsonData) => factGenerator(jsonData))
    .catch((error) => {
      console.log("Problem");
      console.log(error);
    });
});

const generatorButton = document.getElementById("generator-button");
const funFact = document.getElementById("fun-fact");

function factGenerator(jsonData) {
  // Add a listener to the generator button
  generatorButton.addEventListener("click", () => {
    funFact.classList.remove("fade-in"); // remove any animation class

    void funFact.offsetWidth; // make the browser to reflow

    funFact.classList.add("fade-in"); // add the animation class

    const randomIndex = Math.floor(Math.random() * jsonData.length);
    const randomFact = jsonData[randomIndex];

    // HTML Template
    const template = `
          <hr />
          <h3>Did You Know That?</h3>
          <h4><span class="text-color">Year</span>: ${randomFact.year}</h4>
          <p>
              ${randomFact.description}
          </p>
      `;
    funFact.innerHTML = template;
  });
}
