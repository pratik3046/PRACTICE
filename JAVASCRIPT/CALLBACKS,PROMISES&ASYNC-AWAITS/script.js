//CALLBACKS,PROMISES & ASYNC AWAITS(ASYNCHRONOUS PROGRAMMING)

//async await >> promise chain >> callback hell

console.log("one");
console.log("two");
function hello(){
console.log("Hello!!")//Asynchronous programming
}
setTimeout(hello,2000);//timeout,2s=2000ms,it also takes callback
console.log("three");
console.log("four");
//callback-->>function as an argument to another function
function sum(a,b){
    console.log(a+b);
}

function calculator(a,b,sumCallback){
    sumCallback(a,b);
}
calculator(1,2,sum);


//nesting
let age=19;
if(age>=18){
if(age>=60){
console.log("senior");
}
else{
    console.log("middle");
}
}
else{
    console.log("child");
}


function getData(dataId,getNextData){
// console.log("data:",dataId);
return new Promise((resolve,reject)=>{
setTimeout(()=>{console.log("data:",dataId);
    if(getNextData){
    getNextData();
}
resolve("success");
},4000);
})
}

//CALLBACK HELL
getData(1,()=>{
    getData(2,()=>{
    getData(3)
});
});
//promise chain

getData(1).then((res)=>{
    return getData(2)
}).then((res)=>{
    return getData(3)
}).then((res)=>
{
    console.log(res);
})

//promises

let promise =new Promise((resolve,reject)=>{
    console.log("I AM PROMISE")
    // resolve("success");
    reject("eror 404!!");
});

const getPromise=()=>{
   return new Promise((resolve,reject)=>{
        console.log("i am promise");
        resolve("sucess");
    })
};

let yup=getPromise();
yup.then((res)=>{
    console.log("promise fulfilled",res);
})

// Async-Await

async function hello(){//bydefault promise returns
    console.log("hello");
}


function api(){
   return new Promise((resolve,reject)=>{
    setTimeout(() => {
       console.log("get data");
       resolve(200); 
    }, 3000);
   }) 
}

(async function getdata() {
    await api();
    await api();
})(); //IIFE'S
