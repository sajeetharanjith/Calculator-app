const output = document.getElementById("output");
const historyText = document.getElementById("history");
const buttons = document.querySelector(".buttons");
const themeToggle = document.getElementById("themeToggle");

let currentInput = "";
let history = JSON.parse(localStorage.getItem("history")) || [];

// Handle button clicks (Event Delegation)
buttons.addEventListener("click", (e) => {
  if (!e.target.matches("button")) return;

  const value = e.target.getAttribute("data-value");

  handleInput(value);
});

function handleInput(value) {
  if (value === "AC") {
    currentInput = "";
  } 
  else if (value === "DEL") {
    currentInput = currentInput.slice(0, -1);
  } 
  else if (value === "=") {
    calculate();
    return;
  } 
  else {
    currentInput += value;
  }

  updateDisplay();
}

function updateDisplay() {
  output.value = currentInput;
}

function calculate() {
  try {
    const result = eval(currentInput);

    historyText.innerText = currentInput;
    currentInput = result.toString();

    // Save history
    history.push(`${historyText.innerText} = ${result}`);
    localStorage.setItem("history", JSON.stringify(history));

    updateDisplay();
  } catch {
    currentInput = "Error";
    updateDisplay();
  }
}

// Keyboard Support
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || "+-*/.%".includes(e.key)) {
    currentInput += e.key;
  } 
  else if (e.key === "Enter") {
    calculate();
  } 
  else if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
  }

  updateDisplay();
});

// Theme Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});