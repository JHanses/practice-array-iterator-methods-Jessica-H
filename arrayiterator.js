//Task 1: Using forEach()

let cities = ["Tokyo", "New York", "Sydney", "Chicago", "London"];

// Use forEach to log each city in uppercase
cities.forEach(city => console.log(city.toUpperCase()));

/* Output: 
TOKYO
NEW YORK
SYDNEY
CHICAGO
LONDON
*/


// Task 2: Transforming with map()

let numbers = [1, 2, 3, 4, 5];

// Use map to create a new array with each number squared
let squares = numbers.map(num => num * num);

console.log(squares); 
/* Output: 
[1, 4, 9, 16, 25]
*/

// Task 3: Filtering with filter()

let scores = [85, 42, 90, 75, 30, 100];

// Use filter to create a new array containg only scores >= than 80
let highScores = scores.filter(score => score >= 80);

console.log(highScores);
/* Output:
[85, 90, 100]
*/


// Task 4: Finding with find() and findIndex()

let favoriteFood = ["fried rice", "curry", "sezchuan chicken", "fish and chips", "burt ends", "clam chowder"]

// Use find to locate the first food with more than 4 letters
let firstLongFood = favoriteFood.find(food => food.length > 4);

//Use findIndex to find the index of that food
let firstLongFoodIndex = favoriteFood.findIndex(food => food.length > 4);

console.log(firstLongFood);
// Output: "fried rice"

console.log(firstLongFoodIndex);
// Output: 0