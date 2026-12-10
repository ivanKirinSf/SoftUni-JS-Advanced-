function solve(){

let searchField = document.getElementById("searchField");

let searchBtn = document.getElementById("searchBtn");

let row = document.querySelectorAll("tbody tr");

searchBtn.forEach("click", () =>{

let searchText = searchField.value.toLowerCase();

searchField.value = "";

row.forEach(row => {

  row.classList.remove("select");

})

})

if(searchField === ""){
  return;
}

row.forEach(cell => {

  let cells = Array.from(cell)
  .map(cell.textContent.toLowerCase())
  .join("");

  let rowText = cells.querySelectorAll("td");

  if(rowText.includes(searchText)){

      row.classList.add("select");

  }

})

}
