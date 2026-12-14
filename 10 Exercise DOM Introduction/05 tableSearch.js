function solve(){

  let searchField = document.getElementById("searchField");

  let searchBtn = document.getElementById("searchBtn");

  let rows = document.querySelectorAll("tbody tr");

  searchBtn.addEventListener("click", () => {

      let searchText = searchField.value.toLowerCase();

      searchField.vaue = "";

      rows.forEach(row => {

      row.classList.remove("select");

      })

      if(searchText === ""){

        return;

      }
      rows.forEach(row => {

       let cells = row.querySelectorAll("td");

       let rowText = Array.from(cells)
       .map( cell => cell.textContent.toLowerCase() )
       .join(" ");

       if(rowText.includes(searchText)){

         row.classList.add("select")

       }

      })

  })

}
