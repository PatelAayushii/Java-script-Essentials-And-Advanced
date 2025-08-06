// Immediately Invoked Function Expression (IIFE) to encapsulate code
(function () {
  // DOM Selection using querySelector
  const display = document.querySelector("#display");
  const buttons = document.querySelectorAll("button");
  let currentInput = "";

  // Adding event listener to all buttons
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.value;

      if (value !== undefined) {
        // Business Logic: append numbers/operators to current input
        currentInput += value;
        display.textContent = currentInput;
        console.log("Pressed:", value);
      } else if (btn.id === "clear") {
        // Business Logic: clear the display
        currentInput = "";
        display.textContent = "0";
        console.log("Display cleared");
      } else if (btn.id === "equal") {
        try {
          // Business Logic: evaluate expression
          const result = eval(currentInput);
          display.textContent = result;
          currentInput = result.toString();
          console.log("Result:", result);
        } catch (err) {
          display.textContent = "Error";
          currentInput = "";
          console.error("Invalid expression");
        }
      }
    });
  });
})();
