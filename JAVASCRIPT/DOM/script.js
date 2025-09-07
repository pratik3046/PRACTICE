// console.dir(document.body);
// console.log(document.body)                                 ;

// let heading=document.getElementById("heading");
// console.dir(heading);

// let headings=document.getElementsByClassName("heading1")
// console.log(headings);
// let paras=document.getElementsByTagName("p")
// console.dir(paras)


// let elements=document.querySelector("h1")
// console.dir(elements)

// let divi=document.querySelector("div")
// console.dir(divi)

// let h2=document.querySelector("h2");
// console.dir(h2)
// h2.innerText+="from Apna College student"

// let divs=document.querySelectorAll(".box")
// console.log(divs)
// divs[0].innerText="new unique value-1"
// let idx=1;
// for(div of divs){
//     div.innerText='new unique value '+idx;
//     idx++;
// }
// let div =document.querySelector("div");
// console.log(div);
// let id=div.getAttribute("id")
// console.log(id)
// let name=div.getAttribute("name")
// console.log(name)
// let para=div.getAttribute("p");
// para.setAttribute("class","newclass");
// let div=document.querySelector("div");
// console.log(div)
// div.style.backgroundColor="red";
// let newBtn=document.createElement("button");
// newBtn.innerText="click here!"
// console.log(newBtn);
// div.append(newBtn); //add at the ending
// div.prepend(newBtn); //add at the starting and after and before is also used
let newBtn=document.createElement("button");
newBtn.innerText="click me!!";
newBtn.style.color="white"
newBtn.style.backgroundColor="red"
document.querySelector("body").append(newBtn); //inline styling hota hai
//q2
let para=document.querySelector("p");
para.setAttribute("content","newclass");
para.classList.add("newclass");