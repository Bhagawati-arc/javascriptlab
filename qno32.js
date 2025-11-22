
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function generateNumbers() {
  const limit = document.getElementById("limit").value;
  const container = document.getElementById("container");

  container.innerHTML = "";
  container.style.display = "grid";
  container.style.gridTemplateColumns = "repeat(auto-fill, minmax(70px, 1fr))";
  container.style.gridGap = "10px";
  container.style.width = "80%";
  container.style.margin = "auto";
  for (let i = 1; i <= limit; i++) {
    const box = document.createElement("div");

    box.textContent = i;
    box.style.padding = "15px";
    box.style.textAlign = "center";
    box.style.fontSize = "20px";
    box.style.fontWeight = "bold";
    box.style.borderRadius = "5px";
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
}
