function solve(){

let searchField = document.getElementById("searchField");

let searchBtn = document.getElementById("searchBtn");

let rows = document.querySelectorAll("tbody tr");

searchBtn.addEventListener("click", () => {

let searchText = searchField.value.toLowerCase();

searchField.value = "";

rows.forEach(row => {

row.classList.remove("select");

})

})

if(searchField === ""){

return;

};

rows.forEach(row => {

let cells = Array.from(row)
.map(cell => cell.localeCompare())
.join(" ");

let rowText = cells.textContent("tr");

if(rowText.includes(searchText)){

  row.classList.add("select");

}

})

}
