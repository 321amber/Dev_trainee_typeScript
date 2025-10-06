"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    model;
    year;
    constructor(model, year) {
        this.model = model;
        this.year = year;
    }
    startEngine() {
        console.log(`${this.model}'s engine has started.`);
    }
}
const myCar = new Car("Tesla Model 3", 2023);
const yourCar = new Car("Ford Mustang", 2024);
console.log(myCar.model);
myCar.startEngine();
console.log(yourCar.year);
yourCar.startEngine();
// Access Modifiers:
// Public: can be accessed and updated from amywhere.
// private: can be accessible within the calss itself. but in typescript it will give just warning but it will be accessble from anywhere.
//protected: can be accessed from within the class and also from the inherited or extended calsses.
class bottleMaker {
    name;
    constructor(name) {
        this.name = name;
    }
    changeName() {
        //        this.name = "kapoor"; //it will give an error
    }
}
//*** typescript only give warning, will change the name if we run it.
//Getters and Setters nethods:
class UserData {
    _name;
    _age;
    constructor(_name, _age) {
        this._name = _name;
        this._age = _age;
    }
    get name() {
        return this._name;
    }
    set name(value) {
        this._name = value;
    }
}
let u1 = new UserData("Amber", 23);
//static values:
// we can access methiods and properties without using new keyward, just put static before the name of the property.
class Hero {
    static value = 1000;
}
//Abstract Classes and Methods:
class cookingEssentials {
    gas;
    gasName;
    constructor(gas, gasName) {
        this.gas = gas;
        this.gasName = gasName;
    }
}
class sabji extends cookingEssentials {
}
//# sourceMappingURL=classesAndObjects.js.map