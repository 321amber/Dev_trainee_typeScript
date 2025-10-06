class Car {

    constructor(public model: string, public year: number) {
    }

    startEngine(): void {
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
    constructor(public readonly name: string){ // if we don't want anyfunctionality to change the default values or any values, we can put readonly before declaration.

    }

    changeName(){
//        this.name = "kapoor"; //it will give an error
    }
}

//*** typescript only give warning, will change the name if we run it.

//Getters and Setters nethods:

class UserData{
    constructor(public _name:string, public _age:number){}

    get name(){
        return this._name;
    }

    set name(value:string){
        this._name = value;
    }
}

let u1 = new UserData("Amber",23);


//static values:
// we can access methiods and properties without using new keyward, just put static before the name of the property.

class Hero{
    static value = 1000;
}


//Abstract Classes and Methods:

class cookingEssentials{
    constructor(protected gas:string, protected gasName:string){}
}

class sabji extends cookingEssentials{
    
}

