import {add, multiply, subtract} from './mathModule.js';
import { toUpperCase, toLowerCase} from './stringModule.js';
import { findMax, reverseArray } from './arrayModule.js';
import {addAndLogUpper} from './mathModule.js';
import {multiplyMaxNumberAndLogUpper} from './mathModule.js';


console.log("Add: ", add(5, 3));
console.log("Subtract: ", subtract(5, 3));
console.log("Multiply: ", multiply(5, 3));

console.log("Uppercase: ", toUpperCase("hello"));
console.log("Lowercase: ", toLowerCase("hello"));

console.log("Max: ", findMax([1, 10, 40, -1]));
console.log("Reversed: ", reverseArray(["one", "two", "three"]));

addAndLogUpper(5, 3);

multiplyMaxNumberAndLogUpper([1, 10, 40, -1], 2);








