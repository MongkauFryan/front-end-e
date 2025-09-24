//**console.log('Hello World');


//let a = 10;
/*let b = 20;
let sum = x + y;
console.log('The sum of', x, 'and', y, 'is', sum);*/

function sum(a, b) {
    return a + b;
}
console.log('sum' ,sum(5, 15));

function subtraction(a, b) {
  return a - b;
}
console.log('subtraction', subtraction(15, 5));

function multiplication(a, b) {
  return a * b;
}
console.log('multiplication', multiplication(10, 10));

function exponentiation(base, exponent) {
  return base ** exponent;
}
console.log('exponentiation', exponentiation(2, 3));

function division(a, b) {
  return b !== 0 ? a / b : 'Error: division by zero';
}
console.log('division', division(10, 2))

function modulus(a, b) {
  return b !== 0 ? a % b : 'Error: modulus by zero';
}
console.log('modulus' , modulus(10, 3));




// How to create variables: > singleline komentar
/** multiline komen
 * 
 * 
 * 
 */
/*var x;
let y;

// How to use variables:
x = 5;
y = 6;
let z = x + y;*/