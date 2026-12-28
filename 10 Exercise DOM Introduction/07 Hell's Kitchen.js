function solve(){

let textAreaReff = document.querySelector("textarea");

let btnReff = document.getElementById("btnSend");

let bestRestaurantReff = document.getElementById("bestRestaurant");

let workersReff = document.getElementById("workers");

let workerName = "";

let workerSalary = "";

let totalSalaries = 0;
      
let bestSalary = 0; 

btnReff.onclick = function(){

   let input = textAreaReff.value;

   let restaurants = JSON.parse(input);

   let restaurantsObj = {};

   //restaurantsObj.name = "";

   //restaurantsObj.workers =  [];

   for(let restaurant of restaurants){

      let restaurantData = restaurant.split("-");

      let restaurantName = restaurantData[0].trim();

      if(!restaurantsObj.hasOwnProperty(restaurantName)){

         restaurantsObj[restaurantName] = {};

         restaurantsObj[restaurantName]["workers"] = [];                  

         restaurantsObj[restaurantName].averageSalary = 0;

         restaurantsObj[restaurantName].bestSalary = 0;

      }

      let workersArr = restaurantData[1].split(",");

      for(let worker of workersArr){

         let temp = worker.trim().split(" ")

         workerName = temp[0];         

         workerSalary = Number(temp[1]);

         let workerObj = {};

         workerObj.name = workerName;

         workerObj.salary = workerSalary;
         
         restaurantsObj[restaurantName]["workers"].push(workerObj);         

         totalSalaries += workerSalary;         

         if(workerSalary > restaurantsObj[restaurantName].bestSalary){

            bestSalary = workerSalary;

         }

      }

      restaurantsObj[restaurantName].averageSalary = totalSalaries/restaurantsObj[restaurantName]["workers"].length;

      restaurantsObj[restaurantName].bestSalary = bestSalary;

      bestSalary = 0;

   }

}

}
