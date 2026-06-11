const display = document.getElementById("display");

function appendToDisplay(value) {
  if (display.value == "error") {
    display.value = value;
  } else {
    display.value += value;
  }
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "error";
  }
}

document.addEventListener("keydown", function (event) {
  if (event.key >= "0" && event.key <= "9") {
    appendToDisplay(event.key);
  } 
  else if (
    event.key == "+" ||
    event.key == "-" ||
    event.key == "*" ||
    event.key == "/" ||
    event.key == "."
  ) 
  {
    appendToDisplay(event.key);
  } 
  else if (event.key == "=" || event.key == "enter") 
  {
    calculate();
  }
  else if (event.key == "Backspace")
  {
    display.value = display.value.slice(0, -1);
  } 
  else if (event.key == "Escape")
  {
    clearDisplay();
  }
});
