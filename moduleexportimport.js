//util.js
export const add = (a, b) => a + b;
export const substract = (a,b) => a - b;

//app.js
import {add, substract} from "./util";

console.log(add(4, 7));
console.log(substract(7, 4));