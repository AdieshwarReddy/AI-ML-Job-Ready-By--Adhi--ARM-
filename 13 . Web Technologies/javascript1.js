Day 1:

resources :odin project,30 days javascript repo
-------------------------------
  console.log('Hello, World!')
--------------------------------
  <!DOCTYPE html>
<html lang="en">

<head>
	<title>30DaysOfJavaScript</title>
</head>

<body>
	<h1>30DaysOfJavaScript:03 Day</h1>
	<h2>Introduction</h2>
	<button onclick="alert('Welcome to 30DaysOfJavaScript!');">Click Me</button>
	<script src="./helloworld.js"></script>
	<script src="./introduction.js"></script>
	<script src="./variable.js"></script>
	<script src="./main.js"></script>

</body>

</html>

  -----------------------------------------

  console.log('Welcome to 30DaysOfJavaScript')
  ----------------------------------------------

  // the variable values can be accessed from other variable.js file
console.log(firstName, lastName, country, city, age, isMarried) 
console.log(gravity, boilingPoint, PI) // 9.81, 100, 3.14
console.log(name, job, live)
  ------------------------------------------------

  // Declaring different variables of different data types

let firstName = 'Adieshwar Reddy'    // first name of a person
let lastName = 'Mogili'      // last name of a person
let country = 'India'       // country
let city = 'Hyderabad'         // capital city
let age = 100                 // age in years
let isMarried = false

// Declaring variables with number values

const gravity = 9.81         // earth gravity  in m/s2
const boilingPoint = 100     // water boiling point, temperature in oC
const PI = 3.14              // geometrical constant

// Variables can also be declaring in one line separated by comma

let name = 'Santhosh',     //name of a person
  job = 'film maker',
  live = 'bengaluru'

  ---------------------------------------------------
//==DATATYPES==
  
  <!DOCTYPE html>
<html lang="en">

<head>
    <title>30DaysOfJavaScript</title>
</head>

<body>
        <h1>30DaysOfJavaScript:02 Day</h1>
        <h2>Data types</h2>

    <!-- import your scripts here -->
    <script src="./main.js"></script>

</body>

</html>

  //main.js script
  --------------------------------------------------
  //**String methods**

  // Let us access the first character in 'JavaScript' string.

let string = 'JavaScript'
let firstLetter = string[0]
console.log(firstLetter) // J
let secondLetter = string[1] // a
let thirdLetter = string[2]
let lastLetter = string[9]
console.log(lastLetter) // t
let lastIndex = string.length - 1
console.log(lastIndex) // 9
console.log(string[lastIndex]) // t

  -------------------------------------------------------------


  
  
