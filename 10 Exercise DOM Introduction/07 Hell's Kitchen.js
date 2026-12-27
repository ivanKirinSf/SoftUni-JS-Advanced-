function solve(){


let textAreaReff = document.querySelector("textarea");

let btnReff = document.getElementById("btnSend");

let bestRestaurantReff = document.getElementById("bestRestaurant");

let workersReff = document.getElementById("workers");

let workerName = "";

let workerSalary = "";

btnReff.onclick = function(){

   let input = textAreaReff.value;

   let restaurants = JSON.parse(input);

   let restaurantsObj = {};

   for(let restaurant of restaurants){

      let restaurantData = restaurant.split("-");

      let restaurantName = restaurantData[0].trim();

      let workersArr = restaurantData[1].split(",");

      for(let worker of workersArr){

         let temp = worker.trim().split(" ")

         workerName = temp[0];

         workerSalary = temp[1];
      }

   }

}


}
