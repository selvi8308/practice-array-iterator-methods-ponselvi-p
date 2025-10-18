/*Task 1: Using forEach() 
1. Create an array of five of your favorite cities. 
2. Use forEach( ) to log each city name to the console in uppercase. 
3. Submit the output format by adding comments to the code.*/ 
let cityNames = ["Newyork", "chicago", "Newjersy", "Dallas", "Boston"];
cityNames.forEach(city => {
    console.log(city.toUpperCase());
});
//output
//NEWYORK
//CHICAGO
//NEWJERSY
//DALLAS
//BOSTON


/*Task 2: Transforming with map() 
1. Create an array called numbers with the numbers 1-5. 
2. Use map( ) to create an array where each number is squared. Call this array 
squares. 
3. Log the new array.  
4. Submit the output by adding comments to the code.*/ 

let numbers = [1, 2, 3, 4, 5];
let squareArray = numbers.map(num=>num * num);
console.log(squareArray);//output:[ 1, 4, 9, 16, 25 ]


/*Task 3: Filtering with filter() 
1. Create an array called scores containing the numbers 85, 42, 90, 75, 30, and 
100. 
2. Use filter ( ) to create a new array containing only the scores greater than or 
equal to 80. Call this array highScores. 
3. Log the new array. 
4. Submit the output by adding comments to the code. */

let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(score=> score >=80 );
console.log(highScores);//output: [ 85, 90, 100 ]

/*Task 4: Finding with find() and findIndex() 
1. Create an array called favoriteFood that contains a list of your favorite 
dishes. Try to add 5 or 6 elements. 
2. Use find() to locate the first food with more than 4 letters. 
3. Use findIndex( ) to find the index of that fruit.*/

let favoriteFood = ["Bun", "Burger", "Muffin", "Cookies", "Brownies", "cakes"];
let firstLongFood = favoriteFood.find(food => food.length > 4);
console.log("First food with more than 4 letters is :", firstLongFood);//Output:First food with more than 4 letters is : Burger
let firstLongFoodIndex = favoriteFood.findIndex(food => food.length > 4);
console.log("First food Index with more than 4 letters is :", firstLongFoodIndex);//output:First food Index with more than 4 letters is : 1