console.log("JavaScript Connected")

//                  Assignment number # 1 is :  Objects

var car = {
    brand: 'Toyota',
    model: 'Corolla',
    year: 2020,
  }
  
  console.log(car.brand);
  console.log(car.model);
  console.log(car.year);

//                  Assignment number # 2 is :  Objects - Add color , delete Year

car.color = "red";
delete car.year
console.log(car)

//                  Assignment number # 3 is :  Objects - Access person obj using dot and bracket notation

var person = {
  name : "faraz",
  age : 35,
}

console.log("Dot notation : " + person.age)
console.log("Bracket Notation : " + person['age'])


//                  Assignment number # 4 is :  Objects - method showMarks() in student object

var student = {
  name : "faraz",
  rollNum: "WMA-13988",
  marks : 550,
}

student.showMarks = function () {
  alert("Student Marks : " + this.marks)
}

student.showMarks()


//                  Assignment number # 5 is : object inside another (nested object)

var logIn = {
  userName : "Faraz",
  passward : "WMA123123",
  location : {
    country : "Pakistan",
    City : "Karachi",
    Area : "ShahFaisal",
  }
}

console.log(logIn.location)


//                  Assignment number # 6 is : use for...in to loop through an object.

var book = {
  title : "Smart way to learn JS",
  pages : 400,
  author : "Mark Myers"
}

for (var key in book) {
  console.log(key, ":", book[key]);
}


//                  Assignment number # 7 is : Check if property exists.

var phone = {
  name : "samsung",
  model : 2025,
  camera : "50px",
}

var propertyExist = "camera" in phone
console.log(propertyExist)


//                  Assignment number # 8 is : Check if property exists.

var myObj = {
  name:"faraz",
  course : "webdev",
  batch : "2025 b16",
}

var count = 0 ; for(var key in myObj) {
  count++
}
console.log(count)

//                  Assignment number # 9 is : Convert object to array of keys manually.

var myObj2 = {
  name:"faraz",
  course : "webdev",
  batch : "2025 b16",
}

var convertArray = [];
for (var prop in myObj2) {
  convertArray.push(prop)
}
console.log(convertArray)


//                  Assignment number # 10 is : Convert object to array of keys manually.

var animal = {
  name : "Horse",
  speciality : "Run Fast",
  color : "Dark Brown"
}

var newAnimal = {};

for (var key in animal) {
  newAnimal[key] = animal[key];
}
console.log(newAnimal)

//                  CONSTRUCTOR ASSIGNMENT
//                  Assignment number # 1 is :  Make a constructor Person(name, age).


function Person (name , age) {
  this.name = name;
  this.age = age;
}


//                  Assignment number # 2 is :  Create three Person objects.

var person1 = new Person ("faraz" , 35);
var person2 = new Person ("azan" , 7);
console.log(person1)
console.log(person2)

//                  Assignment number # 3 is :  Add a method inside constructor.

function Greeting(name) {
  this.name = name;
  this.sayHi = function(){
    alert("Hi " + this.name)
  }
}

var student = new Greeting("Faraz")
student.sayHi()


//                  Assignment number # 4 is : Show how this refers to each object.

function Welcome (name) {
  this.name = name;
  this.sayHello = function () {
    console.log("Hello ! " + this.name +  "Welcome to our channel.")
  }
}
var welcomeName1 = new Welcome("Faraz");
var welcomeName2 = new Welcome("azan");
var welcomeName3 = new Welcome("iqbal");

console.log(welcomeName1)
console.log(welcomeName2)
console.log(welcomeName3)



//                  Assignment number # 5 is : Set default value for age.

function Welcome2 (name , age) {
  this.name = name;
  this.age = age || 18;
  this.sayHello = function () {
    console.log("My name is " + this.name +  "I am " + this.age)
  }
}
var welcomegreeting1 = new Welcome2("Faraz" , 35);
var welcomegreeting2 = new Welcome2("ali");

welcomegreeting1.sayHello()
welcomegreeting2.sayHello()


//                  Assignment number # 6 is : Add new property city from outside.

function Welcome3 (name , age) {
  this.name = name;
  this.age = age ;
}

var Welcome3 = new Welcome3("Faraz" , 35);
Welcome3.city = "Krachi";
console.log(Welcome3)

//                  Assignment number # 7 is : Use one constructor inside another.

function Constructor1 (name) {
  this.name = name;
}

function Constructor2 (city , bioData) {
  this.city = city;
  this.bio = new Constructor1(bioData);
}

var finalConstructor = new Constructor2 ("karachi" , "Faraz")
console.log(finalConstructor.city)
console.log(finalConstructor.bio.name)


//                  Assignment number # 8 is :Check if an object is from a constructor

function Person(name) {
  this.name = name;
}

var c1 = new Person("Faraz")
var c2 = new Person(35)

console.log(c1 instanceof Person)
console.log(c2 instanceof Person)


//                  Assignment number # 9 is :  Return custom object from constructor.
function Trainer(name) {
  this.name = name;      
  return { name: "Ali" } 
}

var t1 = new Trainer("Faraz");

console.log(t1.name)

//                  Assignment number # 10 is : Make an array of Student objects.
function Students(name, marks) {
  this.name = name;
  this.marks = marks;
}

var students = [
  new Students('Ali', 90),
  new Students('Faraz', 95)
];

for (var i = 0; i < students.length; i++) {
  console.log(students[i].name + " Secured  " + students[i].marks);
}


//                  Assignment  Part 3: Prototypes
//                  Assignment number # 1 is : Add greet method using prototype.


function Greet(name) {
  this.name = name;
}
Greet.prototype.greet = function() {
  console.log("Hello, " + this.name + " ...!");
}

var p1 = new Greet("Faraz")

p1.greet()


//                  Assignment number # 2 is :  Show shared prototype method

function Shared(name) {
  this.name = name;
}

Shared.prototype.share = function() {
  console.log("Hello, " + this.name + "!");
};

var s1 = new Shared("Faraz");
var s2 = new Shared("Azan");

console.log(s1.share === s2.share); 

//                  Assignment number # 3 is :  Add shared property species.

Shared.prototype.species = "human"
console.log("Shared species are " + s1.share === s2.share); 


//                  Assignment number # 4 is : Override prototype method for one object.


function OverWrite(name) {
  this.name = name;
}

OverWrite.prototype.replace = function() {
  console.log("Hello " + this.name);
};

var p1 = new OverWrite("Faraz");
var p2 = new OverWrite("Ali");

p1.replace = function() {
  console.log("Hi " + this.name);
};

p1.replace(); 
p2.replace(); 


//                  Assignment number # 5 is : Use in to check prototype property

var person = {
  greet: function() {
    console.log("Hello!");
  }
};

var specialPerson = Object.create(person);

console.log('greet' in specialPerson); 
console.log('name' in specialPerson);  

//                  Assignment number # 6 is : Add multiple methods to prototype.

function ManyPersons(name) {
  this.name = name;
}
ManyPersons.prototype.eat = function() {
  console.log(this.name + " is eating");
};
ManyPersons.prototype.sleep = function() {
  console.log(this.name + " is sleeping");
};
ManyPersons.prototype.walk = function() {
  console.log(this.name + " is walking");
};
ManyPersons.prototype.play = function() {
  console.log(this.name + " is playing");
};

var p1 = new ManyPersons("Faraz");

p1.eat();
p1.sleep();
p1.walk();  
p1.play()

//                  Assignment number # 7 is : Add a method that uses this keyword.

//                  Assignment number # 8 is :  Show that prototype methods are shared.

function Bike(brand, year) {
  this.brand = brand;
  this.year = year;
}
Bike.prototype.info = function() {
  return this.brand + " " + this.year;
};

var bike1 = new Bike("Hispeed", 2020);
var bike2 = new Bike("Unique", 2022);

console.log(bike1.info === bike2.info); 


//                  Assignment number # 10 is : Simulate inheritance by copying prototype methods manually.








