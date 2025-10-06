function newFunc(a:string):string{ // we need to specify what the function is returning.
    return "string";
}

function newFunc2(name:string, age:number, cb: (argument:string)=>void){ //function types, callback function type given like this
    cb("Hello");
}

newFunc2("Amber", 23, (arg:string)=>{
    console.log(arg);
    
})

//we can also make functional parameters optional using ?:

//Rest parameters in functions.

//... => it is rest/spread operator. both 

function add(...arr:number[]){
    console.log(arr);
    
}

add(1,2,3,4,5,6,7);