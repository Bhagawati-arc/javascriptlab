
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.marginTop = "40px";

const wrapper = document.querySelector(".wrapper");
wrapper.style.textAlign = "center";
wrapper.style.width = "60%";

const h1 = document.querySelector("h1");
h1.style.fontSize = "30px";
h1.style.fontWeight = "bold";
const year = document.getElementById("year");
year.style.fontSize = "40px";

const datetime = document.getElementById("datetime");
datetime.style.padding = "10px";
datetime.style.width = "250px";
datetime.style.margin = "15px auto";
datetime.style.fontSize = "20px";
datetime.style.color = "white";
setInterval(() => {
  year.style.color = randomColor();
}, 1000);
setInterval(() => {
  const now = new Date();
  datetime.textContent = now.toLocaleString();
  datetime.style.backgroundColor = randomColor();
}, 1000);
function randomColor() {
  return `rgb(${rand()}, ${rand()}, ${rand()})`;
}
function rand() {
  return Math.floor(Math.random() * 256);
}
const listItems = document.querySelectorAll("li");

listItems.forEach(li => {
  li.style.listStyle = "none";
  li.style.padding = "12px";
  li.style.margin = "5px 0";
  li.style.fontSize = "18px";
  li.style.borderRadius = "5px";

  const text = li.textContent.toLowerCase();

  if (text.includes("done")) {
    li.style.background = "lightgreen"; 
  } else if (text.includes("ongoing")) {
    li.style.background = "yellow";     
  } else if (text.includes("coming")) {
    li.style.background = "salmon"; 
  }
});
