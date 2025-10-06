//Basic Types of TypeScript
//Primitive types:
//Number: it represents both integers and floating point numbers
let age: number = 30;
let price: number = 19.99;

//String: it represents the string type
let name: string = "Amber";

//boolean:  it represents the boolean type of the numbers
let tick: boolean = false;

//Reference types or non-premitive:
//Arrays: same as js but we have to define the types here also
 let numbers: number[] = [1, 2, 3];
let names: Array<string> = ["John", "Jane"];

//Touples: if we set the number of elements and the type of each element of array is different beforehand, then it becomes a touple
let user: [string, number] = ["Bob", 42];

///enum: it is a way of defining the set of named constants.
enum useData {
    USER_NAME = "Amber",
    USER_AGE = 25
}

//Null - if we are predefining the value of any object null, then we ise this
let emptyValue: null = null;

//Any: if we are not defining type if any variable then, it becomes type of any. it is simply a javascript that bypass the type checking.
 let data: any = "hello";
data = 123;

//Undefined: same as javascript 
let anything: undefined ;

//Unknown: similar to any but safer, if we want to perform any task on any variable , then if it is unknown so we need to check the type first, but in any we can do anything just like js.
 let value: unknown = "test";
if (typeof value === 'string') {
        console.log(value.toUpperCase());
}

//void: used in function, if function doesnot returns anything
function add():void {
    console.log(5+4);
}

//Never: if there is a function which will never return or throw an error, maybe there is an infinite loop inside that function, so it will not execute the code below it .
function throwError(message: string): never {
        throw new Error(message);
}


//Type Inference: if type of a number we do not set and ts automatically understand about the type of the variable , it is called type inference.
//Type Annotations: defining the type if any variable.
let a:number= 12;  //:number is type annotations.

//Interfaces and Type Aliases
interface User{
    name: string, //semicolon bhi laga sakte hai
    email:string,
    password: string,
    gender?: string  //isko pass karo na karo no error
}

function abcd(obj:User):void{
    console.log(`name: ${obj.name}, email: ${obj.email}, password: ${obj.password}`);
    
}

abcd({name :"Amber",email :"amber@gamil.com",password: "1234",gender:"male"}) // evertthing we will have to add which we are defining inside interface. except those data in which we are providing ?:

//Extending inerface:
interface Admin extends User{
    isAdmin:boolean
}

function abc(obj:Admin){
    obj.isAdmin = true;
    obj.name = "Amber";  
}


//Type Aliases
//we can define our own types in ts
type newType = number | string | null;

//union and intersaction types
let unionType: string |number; //this | is union type.

//Intersaction on types
type UserType = {
    name: string,
    email: string
}

type adminType = UserType & {
    getDetails(UserType:string):void;
}

//difference between types and interfaces:
//we can not name two types with same name but we can make two interfaces with same name and they will merge.
//types are used for making new types such as similar to string or number but using interface we actually make the interface of an object.



