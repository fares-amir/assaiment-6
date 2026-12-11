/* Question 1
var name = window.prompt('enter your name');
var age = +window.prompt('enter your age');
var birthday = 2026 - age ;
console.log("Hello " + name +"!" +" You are " + age + " years old and you were born around " +  birthday);  */



/* Question 2
var egp = +window.prompt("Enter amount in EGP");
var usd = (egp / 47.22).toFixed(2) ;
var eur = (egp / 54.35).toFixed(2) ;
var gbp = (egp / 61.95).toFixed(2) ;
console.log(egp + " EGP = " + "$" + usd +" USD, " + "€" + eur +" EUR, " + "£" + gbp + " GBP");  */




/* Question 3
var number = +window.prompt('enter your number')
if (number % 2 === 0) {
    console.log(number + " is an even number");
} else{
    console.log(number + " is an odd number");
} */




/* Question 4
var hour = +window.prompt('enter your hour')
if(hour >= 0 && hour <= 11){
    console.log('Good morning!');
}
else if(hour >= 12 && hour <= 17){
    console.log('Good afternoon!');
}
else if(hour >= 18 && hour <= 23){
    console.log('Good evening!');
}
else{
console.log('invalid hour');
} */




/* Question 5
var score1 = +window.prompt('enter every score1');
var score2 = +window.prompt('enter every score2');
var score3 = +window.prompt('enter every score3');
var avarge = ((score1 + score2 + score3) / 3).toFixed(2) ;
if(avarge>=50){
    console.log("Average: "+ avarge+", "+  "Status: Pass" );
}else{
    console.log("Average: "+ avarge+", "+  "Status: Fail" );
} */




/* Question 6
var num1 = +window.prompt("enter first number");
var num2 = +window.prompt("enter second number");
var operator = window.prompt("enter operator (+, -, *, /)");
var result;
switch (operator) {
  case "+":
    result = num1 + num2;
    console.log(num1 + " + " + num2 + " = " + result);
    break;
  case "-":
    result = num1 - num2;
    console.log(num1 + " - " + num2 + " = " + result);
    break;
  case "*":
    result = num1 * num2;
    console.log(num1 + " * " + num2 + " = " + result);
    break;
  case "/":
    if (num2 === 0) {
      console.log("Cannot divide by zero");
    } else {
      result = num1 / num2;
      console.log(num1 + " / " + num2 + " = " + result);
    }
    break;
  default:
    console.log("invalid operator");
}
*/





/* Question 7
var num = +window.prompt("enter a number");
for (var i = 1; i <= 10; i++) {
  console.log(num + " x " + i + " = " + (num * i));
}
*/



/* Question 8
var  sumEven = "";
for (var i = 2; i <= 10; i++) {
  if (i % 2 === 0) {
    sumEven = sumEven + i;
  }
}
console.log(sumEven);
*/




/* Question 9
var factorial = 1;
for (var i = 5; i >= 1; i--) {
  factorial = factorial * i;
}
console.log(factorial);
*/



/* Question 10
var n = 1;
while (n * n <= 50) {
  n++;
}
console.log(n);
*/



/* Question 11
var num1 = +window.prompt('enter every num1');
var num2 = +window.prompt('enter every num2');
num1=num1+num2;
num2=num1-num2;
num1=num1-num2;
console.log("After Swapping: num1=" + num1 + ", num2=" + num2); */



/* Question 12
var age = +window.prompt("enter your age");
var ticket = window.prompt("do you have a ticket?");
var hasTicket = ticket.toLowerCase() === "yes";
var Enter = age >= 18 || hasTicket;
console.log("Access granted: " + Enter);
*/



/* Question 13
var a = +window.prompt("enter first number");
var b = +window.prompt("enter second number");
var c = +window.prompt("enter third number");
var largest;
if (a >= b) {
  if (a >= c) {
    largest = a;
  } else {
    largest = c;
  }
} else {
  if (b >= c) {
    largest = b;
  } else {
    largest = c;
  }
}
console.log("Largest number is: " + largest);
*/



/* Question 14
var hours = +window.prompt("enter hours worked");
var rate = +window.prompt("enter hourly rate");
var regular;
var overtime;
if (hours > 40) {
  var overtimeHours = hours - 40;
  regular = 40 * rate;
  overtime = overtimeHours * rate * 1.5;
} else {
  regular = hours * rate;
  overtime = 0;
}
var total = regular + overtime;
console.log(
  "Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total
);
*/



/* Question 15
var weight = +window.prompt("enter weight in kg");
var height = +window.prompt("enter height in metr");
var bmi = weight / (height * height);
var category;
if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}
console.log("BMI: " + bmi.toFixed(2) + " - " + category);
*/





/* Question 16
var amount = +window.prompt("enter purchase amount");
var tax = amount * 0.1;
var discount = amount > 100 ? amount * 0.05 : 0;
var final = amount + tax - discount;
console.log(
  "Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + final
);
*/





/* Question 17
var operation = +window.prompt("choose your operation (1: Balance, 2: Withdraw, 3: Deposit)");
var currentBalance = +window.prompt("enter current balance");
var amount;
switch (operation) {
  case 1:
    console.log("Your balance is: $" + currentBalance);
    break;
  case 2:
    amount = +window.prompt("enter withdrawal amount");
    if (amount > currentBalance) {
      console.log("Insufficient balance");
    } else {
      currentBalance = currentBalance - amount;
      console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
    }
    break;
  case 3:
    amount = +window.prompt("enter deposit amount");
    currentBalance = currentBalance + amount;
    console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
    break;
  default:
    console.log("Invalid operation");
}
*/



/* Question 18
for (var i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
*/



/* Question 19
var rows = +window.prompt("enter number of rows");
for (var i = 1; i <= rows; i++) {
  var line = "";
  for (var j = 1; j <= i; j++) {
    line = line + "*";
  }
  console.log(line);
}
*/



/* Question 20
var num = window.prompt("enter a number");
var sum = 0;
for (var i = 0; i < num.length; i++) {
  sum = sum + Number(num[i]);
}
console.log("Sum of digits: " + sum);
*/
