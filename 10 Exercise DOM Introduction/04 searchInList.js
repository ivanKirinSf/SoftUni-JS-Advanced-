function search(){

 let searchText = document.getElementById("searchText").value.toLowerCase();
 let towns = document.querySelectorAll("towns li");

 let matches = 0;

 towns.forEach(function(town){

     town.style.fontWeight = "normal";
     town.style.boldLine = "none";

 })

 towns.forEach(function(town){

    let townName = town.textContent.toLowerCase()

    if(townName === town){

       matches ++;

    town.style.fontWeight = "normal";
    town.style.boldLine = "none";

    }    

 })

}
