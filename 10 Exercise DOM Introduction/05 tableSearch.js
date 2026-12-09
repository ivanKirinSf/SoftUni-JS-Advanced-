function solve(){

let searchField = document.getElementById("searchField");

let searchBtn = document.getElementById("searchBtn");

let rows = document.querySelectorAll("tbody td");

searchBtn.addEventListener( "click", () => {

   let searchText = searchField.value.toLowerCase();

   searchField.value = "";

   rows.forEach(row => {

    row.classList.remove("select")

   })

})

}
