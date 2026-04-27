const display = document.getElementById("display");
const historyText = document.getElementById("historyText");
const historyList = document.getElementById("historyList");
const angleBtn = document.getElementById("angleBtn");

let memory = 0;
let angleMode = "DEG";

function appendValue(value) {
  if (display.value === "0" || display.value === "Error") {
    display.value = value;
  } else {
    display.value += value;
  }
}

function clearDisplay() {
  display.value = "0";
  historyText.innerText = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1) || "0";
}

function calculate() {
  try {
    let expression = display.value;
    let result = Function('"use strict"; return (' + expression + ')')();

    if (!isFinite(result)) {
      display.value = "Error";
      return;
    }

    result = Number(result.toFixed(10));

    historyText.innerText = expression + " =";
    display.value = result;

    addHistory(expression, result);
  } catch {
    display.value = "Error";
  }
}

function scientific(type) {
  try {
    let value = Number(display.value);
    let result;

    if (type === "sqrt") result = Math.sqrt(value);
    if (type === "square") result = Math.pow(value, 2);
    if (type === "log") result = Math.log10(value);
    if (type === "ln") result = Math.log(value);

    if (type === "sin") result = Math.sin(convertAngle(value));
    if (type === "cos") result = Math.cos(convertAngle(value));
    if (type === "tan") result = Math.tan(convertAngle(value));

    if (type === "factorial") result = factorial(value);

    if (result === "Error" || !isFinite(result)) {
      display.value = "Error";
    } else {
      display.value = Number(result.toFixed(10));
    }
  } catch {
    display.value = "Error";
  }
}

function convertAngle(value) {
  return angleMode === "DEG" ? value * Math.PI / 180 : value;
}

function toggleAngle() {
  angleMode = angleMode === "DEG" ? "RAD" : "DEG";
  angleBtn.innerText = angleMode;
}

function factorial(n) {
  if (n < 0 || !Number.isInteger(n)) return "Error";

  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }

  return result;
}

function addHistory(expression, result) {
  const li = document.createElement("li");
  li.innerText = `${expression} = ${result}`;

  li.onclick = () => {
    display.value = result;
  };

  historyList.prepend(li);
}

function clearHistory() {
  historyList.innerHTML = "";
}

function copyResult() {
  navigator.clipboard.writeText(display.value);
  alert("Result copied!");
}

function toggleTheme() {
  document.body.classList.toggle("light");
}

function memoryAdd() {
  memory += Number(display.value);
}

function memorySubtract() {
  memory -= Number(display.value);
}

function memoryRecall() {
  display.value = memory;
}

function memoryClear() {
  memory = 0;
}

document.addEventListener("keydown", function(event) {
  const key = event.key;

  if (!isNaN(key) || "+-*/.%()".includes(key)) {
    appendValue(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearDisplay();
  }
});