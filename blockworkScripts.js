document.querySelectorAll('input[name="blockType"]').forEach(radio => {
  radio.addEventListener('change', function () {
      // Show or hide forms based on selected steel type (beam, slab, or column)
      document.getElementById('centreLineForm').style.display = this.value === 'centreLine' ? 'block' : 'none';
      document.getElementById('squareMetreForm').style.display = this.value === 'squareMetre' ? 'block' : 'none';
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const windowDDT = document.getElementById("windowDDT");
  const doorDDT = document.getElementById("doorDDT");

  const doorDynamicContainer = document.getElementById("doorDynamicContainer");
  const windowDynamicContainer = document.getElementById("windowDynamicContainer");

  const resultContainer = document.getElementById("resultContainer");

  const windowDDTSquare = document.getElementById("windowDDTSquare");
  const doorDDTSquare = document.getElementById("doorDDTSquare");

  let dynamicInputs = {};
  
  const addDynamicInputs = (selectedValue, type, contain) => {
      const uniqueKey = `${type}-${selectedValue}`;
      if (!dynamicInputs[uniqueKey]) {
          const container = document.createElement("div");
          container.classList.add("input-group");

          if (selectedValue === "others") {
              container.innerHTML = `
                  <label>Custom Dimensions (${type} - Others):</label>
                  <input type="number" placeholder="Width (m)" class="dimension-width">
                  <input type="number" placeholder="Height (m)" class="dimension-height">
                  <input type="number" placeholder="Quantity" class="dimension-quantity">
              `;
          } else {
              const [width, height] = selectedValue.split("x").map(Number);
              container.innerHTML = `
                  <label>${type} ${selectedValue}:</label>
                  <input type="number" placeholder="Quantity" class="dimension-quantity" data-width="${width}" data-height="${height}">
              `;
          }

          dynamicInputs[uniqueKey] = container;
          contain.appendChild(container);
      }
  };

  // Event listener for Window DDT
  windowDDT.addEventListener("change", () => {
      const selectedValue = windowDDT.value;
      if (selectedValue) {
          addDynamicInputs(selectedValue, "Window", windowDynamicContainer);
      }
  });
  windowDDTSquare.addEventListener("change", () => {
      const selectedValue = windowDDTSquare.value;
      if (selectedValue) {
          addDynamicInputs(selectedValue, "SquareWindow", windowDynamicContainer);
      }
  });
  // Event listener for Door DDT
  doorDDT.addEventListener("change", () => {
      const selectedValue = doorDDT.value;
      if (selectedValue) {
          addDynamicInputs(selectedValue, "Door", doorDynamicContainer);
      }
  });
  doorDDTSquare.addEventListener("change", () => {
      const selectedValue = doorDDTSquare.value;
      if (selectedValue) {
          addDynamicInputs(selectedValue, "SquareDoor", doorDynamicContainer);
      }
  });

  // Calculate remaining area
  calculateCentrelineBlock.addEventListener("click", () => {
      const length = parseFloat(document.getElementById('totalGirth').value) || 0;
      const height = parseFloat(document.getElementById('blockHeight').value) || 0;

      if (isNaN(length) || isNaN(height)) {
          resultContainer.textContent = "Please enter valid length and height.";
          return;
      }

      const totalArea = length * height;
      let usedArea = 0;

      // Calculate used area from dynamic inputs
      Object.values(dynamicInputs).forEach(container => {
          const quantities = container.querySelectorAll(".dimension-quantity");
          quantities.forEach(quantityInput => {
              const quantity = parseFloat(quantityInput.value);
              if (isNaN(quantity) || quantity <= 0) return;

              if (quantityInput.hasAttribute("data-width")) {
                  const width = parseFloat(quantityInput.getAttribute("data-width"));
                  const height = parseFloat(quantityInput.getAttribute("data-height"));
                  usedArea += width * height * quantity;
              } else {
                  const width = parseFloat(container.querySelector(".dimension-width").value);
                  const height = parseFloat(container.querySelector(".dimension-height").value);
                  if (!isNaN(width) && !isNaN(height)) {
                      usedArea += width * height * quantity;
                  }
              }
          });
      });

      const remainingArea = totalArea - usedArea;
      const blockCalculate = Math.max(remainingArea * 10, 0); // Ensure no negative blocks
      const percentage = 0.2 * blockCalculate;
      const final = percentage + blockCalculate;
      let cementNeeded = Math.ceil(final / 50);

      resultContainer.innerHTML = `
          <p><strong>Total Used Area:</strong> ${usedArea.toFixed(2)} m²</p>
          <p><strong>Remaining Area:</strong> ${remainingArea.toFixed(2)} m²</p>
          <p><strong>Total Block Needed:</strong> ${final.toFixed(2)} blocks</p>
          <p><strong>Total Bag of Cement Needed for the Blocks:</strong> ${cementNeeded} bags</p>
      `;
  });

  calculateSquareBlock.addEventListener("click", () => {
      const length = parseFloat(document.getElementById('blockLength').value) || 0;
      const breadth = parseFloat(document.getElementById('blockBreadth').value) || 0;
      const height = parseFloat(document.getElementById('blockHeight').value) || 0;

      if (isNaN(length) || isNaN(height)) {
          resultContainer.textContent = "Please enter valid length and height.";
          return;
      }

      const perimeter = 2 * (length + breadth);
      const totalArea = perimeter * height;
      let usedArea = 0;

      // Calculate used area from dynamic inputs
      Object.values(dynamicInputs).forEach(container => {
          const quantities = container.querySelectorAll(".dimension-quantity");
          quantities.forEach(quantityInput => {
              const quantity = parseFloat(quantityInput.value);
              if (isNaN(quantity) || quantity <= 0) return;

              if (quantityInput.hasAttribute("data-width")) {
                  const width = parseFloat(quantityInput.getAttribute("data-width"));
                  const height = parseFloat(quantityInput.getAttribute("data-height"));
                  usedArea += width * height * quantity;
              } else {
                  const width = parseFloat(container.querySelector(".dimension-width").value);
                  const height = parseFloat(container.querySelector(".dimension-height").value);
                  if (!isNaN(width) && !isNaN(height)) {
                      usedArea += width * height * quantity;
                  }
              }
          });
      });

      const remainingArea = totalArea - usedArea;
      const blockCalculate = Math.max(remainingArea * 10, 0); // Ensure no negative blocks
      const percentage = 0.2 * blockCalculate;
      const final = percentage + blockCalculate;
      let cementNeeded = Math.ceil(final / 50);

      resultContainer.innerHTML = `
          <p><strong>Total Used Area:</strong> ${usedArea.toFixed(2)} m²</p>
          <p><strong>Remaining Area:</strong> ${remainingArea.toFixed(2)} m²</p>
          <p><strong>Total Block Needed:</strong> ${final.toFixed(2)} blocks</p>
          <p><strong>Total Bag of Cement Needed for the Blocks:</strong> ${cementNeeded} bags</p>
      `;
  });
});
