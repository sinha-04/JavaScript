let display = document.getElementById("display");

function append(value) {
   if (display.innerText === "0") {
      display.innerText = value;
   } else {
      display.innerText += value;
   }
}

function clearDisplay() {
   display.innerText = "0";
}

function calculate() {
   try {
      let exp = display.innerText
         .replace(/×/g, '*')
         .replace(/÷/g, '/');

      display.innerText = eval(exp);
   } catch {
      display.innerText = "Error";
   }
}