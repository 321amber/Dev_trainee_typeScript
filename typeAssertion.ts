//when we know more about any particular thing (variable/value) more than the typescript, so we use type assertion.

let a:any = 12;

<number>a; //type assertion
//or
(a as number) //type assertion

 a = Number("12"); //typecasting

 //not null assertion operator "!"
 let b: null | undefined|  string;
b = "hey";
b! //that means the value of b will not be a null or undefined.