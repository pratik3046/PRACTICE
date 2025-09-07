for(let i=1;i<=5;i++){
    console.log ("pratik here!!")
}
// for-of loop---->>>> strings and arrays
let str="BAPUBHAI";
let size=0;
for(let i of str){
    console.log(i)
    ++size;
}
 console.log ("string size=",size);//we can not use this loops for objects



 //for in loop---->>> objects
 let student={
    name: "pratik kumar",
    age:19,
    cgpa:8.57,
    ispass: true,
 };
 for(let key in student){
    console.log  ("keys=",key);
 }



 //practice question1
 for (let i=0;i<=100;i++){
   if(i%2===0){
    console.log(i)
   }
 }