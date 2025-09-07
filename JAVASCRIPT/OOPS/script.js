// const employee={
//     calcTask(){
//         console.log("task rate is 10%");
//     }
// }
// const karanarjun={
//  salary:50000,
//   calcTask(){
//         console.log("task rate is 20%");
//     }
// }
// karanarjun.__proto__=employee;


// class ToyotaCar{
//     constructor(){
//         console.log("creating new object")//if we call an object the constructor is invoked 1st
//     }
// start(){
//     console.log("start");
// }
// stop(){
//     console.log("stop");
// }
// setBrand(brand){
//     this.brand=brand;
// }

// }

// let fortuner= new ToyotaCar();
// fortuner.setBrand("FORTUNER");


// class Parent{
//     hello(){
//         console.log("hello!!");
//     }
// }
// class Child extends Parent{

// }
// let obj= new Child();



// class Person{
//     constructor(){
//         console.log("enter parent constructor")
//         this.species="HOMO-SAPIENS";
//     }
//     eat(){
//         console.log("eat")
//     }
//     sleep(){
//         console.log("sleep")
//     }
//     work(){
//         console.log("do nothing")//method overriding
//     }
// }
// class engineer extends Person{
//     constructor(branch){
//         console.log("enter child constructor")
//         super();//to invoke parent class constructor
//         this.branch=branch;
//         console.log("exit child constructor")
//     }
//     work(){
//         super.eat();
//         console.log("solve problems,build something");//super class is also used to invoke the method and properties of parent class
//     }
// }

// let engobj= new engineer("computer science and engiineering");


//practice-1
let data="secret information";

class User{
    constructor(name,email){
        this.name=name;
        this.email=email;
    }
    viewData(){
        console.log("data=",data)
    }
}
let stud1=new User("pratik","qwerty@gmail.com");
let stud2=new User("nuno","nuno@gmail.com");
let teacher1=new User("ganesh","rtyui@gmail.com");


//practice-2
class Admin extends User{
    constructor(name,email){
        super(name,email)
    }
    editData(){
      data="some new data";
    }
}

let Admin1=new Admin("admin","admin@gmail.com");


//ERROR HANDELING
let a=5;
let b=10;
console.log("a=",a);
console.log("b=",b);
try{
console.log("a+b=",a+c);
}
catch(err){
    console.log(err);
}
console.log("a-b=",a-b);
console.log("a*b=",a*b);