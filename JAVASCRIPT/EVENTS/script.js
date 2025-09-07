// let btn1=document.querySelector("#btn1");

// btn1.onclick=()=>{
//     console.log("btn1 was clicked");
//     let a=25;
//     a++;
//     console.log(a);
// };

// btn1.addEventListener("click",()=>{
//     console.log("btn1 was clicked!!")
// });
// const handeler2=()=>{
//     console.log("btn1 was clicked!!--handeler2")}
// btn1.addEventListener("click",handeler2);
// btn1.removeEventListener("click",handeler2);
let modebtn=document.querySelector("#mode");
let body=document.querySelector("body");
let currmode="light"// dark
modebtn.addEventListener("click",()=>{
if(currmode==="light"){
    currmode="dark";
    // document.querySelector("body").style.backgroundColor="black";
   body.classList.add("dark");
   body.classList.remove("light");

}
else{
    currmode="light";
    // document.querySelector("body").style.backgroundColor="white";
  body.classList.add("light");
  body.classList.remove("dark");

}
console.log(currmode);
})