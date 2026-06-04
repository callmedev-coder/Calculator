let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");

let str = "";
input.value = str;

buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    let value = e.target.innerHTML;

    if (value == "=") {
      try {
        str = eval(str).toString();
      } catch {
        str = "Error";
      }
      input.value = str;
    } else if (value == "AC") {
      str = "";
      input.value = str;
    } else if (value == "DEL") {
      str = str.slice(0, -1);
      input.value = str;
    } else {
      if (str === "Error") str = "";
      str += value;
      input.value = str;
    }
  });
});
