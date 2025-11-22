
const container = document.getElementById("container");

container.style.display = "grid";
container.style.gridTemplateColumns = "repeat(10, 1fr)";
container.style.gridGap = "10px";
container.style.width = "60%";
container.style.margin = "20px auto";
container.style.textAlign = "center";
container.style.fontFamily = "Arial, sans-serif";
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

for (let i = 0; i <= 100; i++) {
  let box = document.createElement("div");

  box.textContent = i;
  box.style.padding = "20px 0";
  box.style.fontSize = "22px";
  box.style.fontWeight = "bold";
  box.style.borderRadius = "6px";
  box.style.color = "white";

  if (isPrime(i)) {
    box.style.background = "red";
  }

  else if (i % 2 === 0) {
    box.style.background = "green";
  }
  else {
    box.style.background = "yellow";
    box.style.color = "black";
  }
  container.appendChild(box);
}
