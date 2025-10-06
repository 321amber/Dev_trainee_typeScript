"use strict";
// it gives us power to make function to get any type of the arguments.
// in generics, when we are using the function at that time we can define the function about the type of the function, it is generics,
//we can do it without doing upper thing but if we dont use generics, the function will not be able to get the type of the arguments.
Object.defineProperty(exports, "__esModule", { value: true });
//Generic Functions
function abcd(a, b, c) {
    console.log(a, b, c);
}
abcd("hello", "bhai", 25); //use karte time hum <> dena ek optional hota hai but in defining phase it is mandatory.
abcd(12, "new", 15);
function newFunc3(obj) { }
;
newFunc3({ name: "Amber", age: 23, key: "didifbdwiufbi" });
//Generics Classes:
class newClass {
    key;
    constructor(key) {
        this.key = key;
    }
    ;
}
let b1 = new newClass("hello");
let b2 = new newClass(12);
console.log(b1, b2);
//# sourceMappingURL=generics.js.map