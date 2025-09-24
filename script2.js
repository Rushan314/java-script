
let personAge = prompt('Сколько вам лет?')
alert('Вам' + personAge + ' лет')
let personName = prompt('Как вас зовут?');
alert(`Добро пожаловать на сайт ${personName}`); 

let a = 13;
let b = 5;
let raz = a / b
let sum = a + b
console.log(`${sum}`);
console.log(`${raz}`);

alert(a);
let abc = 2;
alert('abc' * 3)

alert( 1 / 0);
alert(-1 / 0);
alert('2' * '3');


let num1 = parseFloat(prompt("Введите первое число:"));
let num2 = parseFloat(prompt("Введите второе число:"));

let sum1 = num1 + num2;
let difference = num1 - num2;
let product = num1 * num2;
let quotient = num2 !== 0 ? num1 / num2 : 'Деление на ноль';
let remainder = num2 !== 0 ? num1 % num2 : 'Деление на ноль';


console.log(`${sum1}`);
console.log(`${difference}`);
console.log(`${product}`);
console.log(`${quotient}`);
console.log(`${remainder}`);



const number = parseFloat(prompt("Введите число:"));  
  
if (number > 5) {  
    console.log("Число больше 5");  
} else if (number < 5) {  
    console.log("Число меньше 5");  
} else {  
    console.log("Число равно 5");  
}  


let test1 = 1;
let test2 = 2;

if (test2 > test1) {
	console.log('+++'); // сработает это
} else {
	console.log('---');
}


 
const input = prompt("Введите число:");  
  
const numbir = parseFloat(input);  
    
if (numbir > 0 && numbir < 15) {  
    console.log("Число больше 0 и меньше 15");  
} else {  
    console.log("Число не соответствует условиям (должно быть больше 0 и меньше 15)");  
}  