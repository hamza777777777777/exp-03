function calculator() {
  let one = document.getElementById("one").value;
  let two = document.getElementById("two").value;

  if (one == "" || two == "") {
    alert("Please enter both numbers");
    return;
  }

  let a = Number(one);
  let b = Number(two);

  let addition = a + b;
  let subtraction = a - b;
  let multiplication = a * b;
  let division = () => {
    if (b === 0) {
      return "Cannot divide by zero";
    }   else {
      return a / b;
    }
  }

  document.getElementById("res").innerHTML =
    `Addition: ${addition} <br> Subtraction: ${subtraction} <br> Multiplication: ${multiplication} <br> Division: ${division()}`;
  document.querySelector(".result").style.display = "flex";
}

document.getElementById("sub").addEventListener("click", calculator);
