function search(){

  let searchText = document.getElementById("searchText").value.toLowerCase();

  let towns = document.querySelectorAll("#towns li");

  let matches = 0;

  towns.forEach(function(town){

       town.style.fontWeight = "normal";
       town.style.textDecoration = "none";

  })

  towns.forEach(function(town){

     let townName = town.textContent.toLowerCase();

     if(townName.includes(searchText)){

        town.style.fontWeight = "bold";
        town.style.textDecoration = "underline";

        matches ++;

     }

  })

  document.getElementById("result").textContent = `${matches} matches found`

}
