let count = 4;

const countDisplay = document.getElementById("count");
const plusBtn = document.getElementById("plusBtn");
const minusBtn = document.getElementById("minusBtn");
const resetBtn = document.getElementById("resetBtn");
function updateNumberColor() {
  countDisplay.style.background = "lightpink";
  countDisplay.textContent = count;
}

updateNumberColor();

plusBtn.addEventListener("click", () => {
  count++;
  updateNumberColor();
});
minusBtn.addEventListener("click", () => {
  count--;
  updateNumberColor();
});
resetBtn.addEventListener("click", () => {
  count = 0;
  updateNumberColor();
});
