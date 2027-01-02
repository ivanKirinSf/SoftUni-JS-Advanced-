function solve(){

let textAreaReff = document.querySelector("textarea");

let btnReff = document.getElementById("btnSend");

let bestRestaurantReff = document.getElementById("bestRestaurant");

let workersReff = document.getElementById("workers");

let workerName = "";

let workerSalary = "";

let totalSalaries = 0;
      
let bestSalary = 0; 

let bestAverageSalary = 0;

let bestRestaurant = "";

let bestRestaurantObj = {};
btnReff.onclick = function(){

   let input = textAreaReff.value;

   let restaurants = JSON.parse(input); // ["PizzaHut - Peter 500, George 300, Mark 800", "TheLake - Bob 1300, Joe 780, Jane 660"]


   let restaurantsObj = {};

   //restaurantsObj.name = "";

   //restaurantsObj.workers =  [];

   for(let restaurant of restaurants){

      let restaurantData = restaurant.split("-");  // ["PizzaHut", "Peter 500, George 300, Mark 800"]

      let restaurantName = restaurantData[0].trim(); // "PizzaHut"

      if(!restaurantsObj.hasOwnProperty(restaurantName)){

         restaurantsObj[restaurantName] = {};

         restaurantsObj[restaurantName]["workers"] = [];                  

         restaurantsObj[restaurantName].averageSalary = 0;

         restaurantsObj[restaurantName].bestSalary = 0;

      }

      let workersArr = restaurantData[1].split(","); // ["Peter 500", "George 300", "Mark 800"]

      for(let worker of workersArr){

         let temp = worker.trim().split(" ") // ["Peter", "500"]

         workerName = temp[0];       //   "Peter"

         workerSalary = Number(temp[1]); // 500

         let workerObj = {}; 

         workerObj.name = workerName; //workerObj { name:"Peter" }

         workerObj.salary = workerSalary; //workerObj { name:"Peter", salary: 500}
         
         restaurantsObj[restaurantName]["workers"].push(workerObj); // restaurantsObj{ PizzaHut{workers=[workerObj{name:"Peter", salary: 500}]}}        

      }

      for(let el of restaurantsObj[restaurantName].workers){

         totalSalaries += el.salary;
         
         if(el.salary > bestSalary){

            bestSalary = el.salary;

         }
      }

      restaurantsObj[restaurantName].averageSalary = totalSalaries/restaurantsObj[restaurantName]["workers"].length;

      restaurantsObj[restaurantName].bestSalary = bestSalary;

      bestSalary = 0;

      totalSalaries = 0;

   }

   for(let obj in restaurantsObj){

     let objAverageSalary = restaurantsObj[obj].averageSalary;

     if(objAverageSalary > bestAverageSalary){

      bestAverageSalary = objAverageSalary;

      bestRestaurant = obj;

     }

}

bestRestaurantObj = restaurantsObj[bestRestaurant];

let output1 = `Name: ${bestRestaurant} Average Salary: ${bestRestaurantObj.averageSalary.toFixed(2)} Best Salary: ${bestRestaurantObj.bestSalary.toFixed(2)}`

bestRestaurantReff.querySelector('p').textContent = output1;

let output2 = "";

let sortedWorkers = bestRestaurantObj.workers.sort((a, b) => b.salary - a.salary)

for(let line of sortedWorkers){

let text = ` Name: ${line.name} With Salary: ${line.salary}`

output2 += text

}

workersReff.querySelector('p').textContent = output2;

}

}
