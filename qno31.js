
const countries = [
  "Afghanistan","Albania","Algeria","Andorra","Angola","Argentina","Armenia","Australia","Austria",
  "Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin",
  "Bhutan","Bolivia","Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cambodia",
  "Cameroon","Canada","Chad","Chile","China","Colombia","Comoros","Congo","Costa Rica",
  "Croatia","Cuba","Cyprus","Denmark","Djibouti","Dominica","Ecuador","Nepal","Eritrea",
  "India","Ethiopia","Fiji","Finland","France","Gabon","Egpyt","Georgia","Germany"
];
const first50 = countries.slice(0, 50);

const table = document.getElementById("countriesTable");

const perRow = 6;
for (let i = 0; i < first50.length; i += perRow) {
  const row = document.createElement("tr");
  for (let j = i; j < i + perRow; j++) {
    const cell = document.createElement("td");
    cell.style.padding = "10px";
    cell.style.fontSize = "18px";
    cell.style.fontFamily = "Arial";

    if (first50[j]) {
      cell.textContent = first50[j];
    }

    row.appendChild(cell);
  }

  table.appendChild(row);
}
