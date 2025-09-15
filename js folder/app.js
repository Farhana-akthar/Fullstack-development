console.log("Hello, I am running JavaScript in VS Code terminal!");
let age1=20;
let addage1=age1+2;
let subage1=age1-2;
let mulage1=age1*2;
let divage1=age1/2;

console.log(addage1);
console.log(subage1);
console.log(mulage1);
console.log(divage1);
let length=5;
let breadth=8;
function calculatetheareaofrectangle(length,breadth){
    return length*breadth;
}
let area=calculatetheareaofrectangle(length,breadth);
console.log("the area of rectangle is:"+area);

console.log("calculator of 4 operations");
let num1=10;
let num2=20;
function addition(number1,number2){
    return number1+number2;
}
function subtraction(number1,number2){
    return number1-number2;
}
function multiplication(number1,number2){
    return number1*number2;
}
function division(number1,number2){
    if(number2===0){
        return "error:cannot divide by zero!"
    }
    return number1/number2;
}
let add=addition(num1,num2);
let sub=subtraction(num1,num2);
let mul=multiplication(num1,num2);
let div=division(num1,num2);
console.log("addition:"+add);
console.log("subtraction:"+sub);
console.log("multiplication:"+mul);
console.log("division:"+div);
let amount=2000;
let rate=20;
let time=40;
function compoundintrest(amount,rate,time){
    return amount*(Math.pow((1+rate/100),time));
}
let ci= compoundintrest(amount,rate,time)

console.log("compound intrest:"+ci)
// if conditions
age = 21
if (age>=18) {
    console.log("you are eligible")
} else{
    console.log("you are not eligible")
}
//calculator using if conditions
//grading systemusing ifelse conditions 
let score = 75;
if (score>=90) {
    console.log("grade:A");
} else if(score>=80){
    console.log("grade:B");
} else if(score>=70){
    console.log("grade:C")
} else {
  console.log("grade:F")  
}
//a>>b
//sp = 30kmph
//every 10 sp = sp*2
//max speed = 120
//he travelled for 96 mins
let speed = 30;
let distance = 0;
for(i=10;i<=90;i+=10){
    distance = distance+speed/6;
    if(speed<120){
       speed*=2;
    }
}
distance = distance + speed/10
console.log(distance);
//auto fare
function calculateFare(distance1) {
    let fare = 0;

    if (distance1 <= 4) {
        fare = 30;
    } else if (distance1 <= 9) {
        fare = 30 + 10;
    } else if (distance1 <= 19) {
        fare = 30 + 10 + 15;
    } else {
        fare = 30 + 10 + 15 + 20;
    }

    return fare;
}

// test
let distance1 = 19.5;
console.log("Total Fare = ₹" + calculateFare(distance1));

//while loop
let g=0;
while(g < 3){
    console.log(g);
    g++;
}
let j=1;
while(j<=10){
    console.log("5 x " + j + " = " + (5 * j));
    j++
}
//dom manipulations
// select an element
const myDiv = document.getElementById('myDiv');
//change its text content
myDiv.textContent = 'Hello, DCM Manipulation!';
//add a class
myDiv.classList.add('heghlight');
//create a new paragraph and append it 
const newParagraph = document.createElement('p');
newParagraph.textContent = 'This is a new paragraph';
myDiv.appendChild(newParagraph);
//add an event listener
myDiv.addEventListener('click', () => {
    alert('Div clicked!');
});
















