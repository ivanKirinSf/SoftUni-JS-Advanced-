function solve(){

let searchText = document.getElementById("searchField");

let rows = document.querySelectorAll("table tr");

let mailReff = "";

let courseReff = "";

for(let i = 0; i < rows.length; i++){

let data = rows[i].children;

mailReff = data[1];

courseReff = data[2];

if(searchText.includes(mailReff)){   

}

}

}
