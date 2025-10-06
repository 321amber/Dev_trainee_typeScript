"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function newFunc(a) {
    return "string";
}
function newFunc2(name, age, cb) {
    cb("Hello");
}
newFunc2("Amber", 23, (arg) => {
    console.log(arg);
});
//we can also make functional parameters optional using ?:
//Rest parameters in functions.
//... => it is rest/spread operator. both 
function add(...arr) {
    console.log(arr);
}
add(1, 2, 3, 4, 5, 6, 7);
//# sourceMappingURL=functions.js.map