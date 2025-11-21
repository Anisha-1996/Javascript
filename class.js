
// Map() & ForEach()

// const arr = [1 ,2, 3];

// const doubled = arr.map(x => x * 2);
// console.log(doubled);

// const result = arr.forEach(x => x * 2);
// console.log(result);

// // filter()  
// let a1  =[1,2,3,4,5];
// let a2 = a1.filter((num) => num > 1);
// console.log(a2);


// reduce() - method is reduced to array to a single value and executes a provided function for each value of the array (from left to right) and then return value of the function is stored in the accumulator 

// let a1 = [1,2,3,4,5];
// let sum = a1.reduce(
//      function(acc_element , current_element){
//         return acc_element + current_element

//     });

// console.log(sum);

// // find the longest word from an array using reducer

// let words1= ['apple','banana','orange','pineapple'];

// const longestWord = words1.reduce((acc ,long)=> acc.length > long.length ? acc : long );
// console.log(longestWord);

// find() - method is used to get the first element of the array

let array = [10 ,30, 20 ,40 ,50];
let find = array.find(function(element) {
    return element > 20;
});
console.log(found);

// sort() - t takes a comparison function as a argumentI

// const fruits =['banana','apple','cherry'];
// fruits.sort();
// console.log(sort);

// let numbers = [10,20,30,40,50];
// numbers.sort(function(a,b) {
//     return a-b
// });
//   console.log(numbers);

// includes() - Methods return true if the array contains the specified value 

// const a1 = [10,20,30,40,50];
// let n1 = 30; n2 = 45;
// const r1 = a.includes(a1);
// const r2 = a.includes(a2);
// console.log(n1, "is present in  Array:",r1);
// console.log(n1, "is present in Array:",r2);

// rest and spread

const a1 = [1,2,3];
const a2 = [...a1 , a2];
let a3 = [...a1, ...a2];
console.log(a2);


// Destructuring array 

const numbers =[10,20,30,40,50];
const  [a, b, c, d] = numbers ;
console.log(a);
console.log(d);

// Create a number 
let n = new numbers("2");
console.log(n);

// let num = Number("10"); console.log(num === 10); //true
// let num = Number_MAX_VALUE_; console.log(num);
// let num = Number_MIN_VALUE_; console.log(num);
// let num = Number.POSITIVE_INFINITY; console.log(num); //infinity

function randomgenerate(min,max,range){
  let arr =[];
  for (let i = 0; i<range; i++){
  const random = Math.floor(Math.random()*(max-min)+min)
  arr.push(random)
}
return(arr);
}
console.log(randomgenerate(10 ,50, 2))

function getDayName(day){
      console.log("....date",date);
      let days =["Sunday","Monday","Tuesday","Wednesday","Thrusday","Friday","Saturday"];
      return days[date.getDay()]
}
console.log(getDayName.apply(new Date()));

// An object literal is a list of name : value pairs inside the curly braces () 

const person = {
firstname : "John",
lastname : "Doe",
age : 50,
eyecolor : "blue",
};
console.log(person);

// this - keyword refers to an object 
// this is not a variable .It is a keyword .You cannot change the value of this 

const user = {
  name :"Anisha",
  showname: function(){
    console.log(this.name);
  }
};
user.showname();
console.log(user.name);

const person = {
  firstname: "John",
  lastname: "Doe",
  id: 5566,
  fullName: function() {
  return this.firstname +" " +this.lastName;
}
};
console.log(person);
person.age = 30;
console.log("....","person");

// Call 
// calls a function with a given this value and arguments

function greet (city ,state){
  console.log("Hi, I'm" +this.name+"" +this.age + "form"+ city + state)
}
const user1 = {
  name: "Anisha",
  age: 30,
};
const user2 ={
  name: "Anisha",
  age: 25,
};
greet.call(user,"Mumbai","West Bengal");
greet.call(user,"Goa");

// apply() - Works just like call(); but arguments are passed as an array 
  
function greet (city , state){
  console.log("Hi,I'm" +this.name+"" +this.age + "form"+ city + state)
  const user = {
    name: "Anisha",
    desc : hgjf,
  }
  };
  greet.apply(user, ["Delhi"]);

  // difference

  function greet(greeting name){
    console.log('$(greeting),$(name)|My name is ${this.name}');
    
    const person = { name: "Alice"};
    greet.call(person, "Hello","Bob");
    greet.apply(person,{""})
  }

  // Promise 

  // pending  
  // fulfill(resolve) 
  // reject 
    function fetchData(){
  const Promise = new Promise((resolve, reject) => {
    setTimeOut(())

  }
  
    }

  











 

