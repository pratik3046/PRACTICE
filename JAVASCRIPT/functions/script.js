//functions-->block of code that performs  a specific task,can be envoked whenever needed
  // console.log("hello!")

  
  function myfunction(msg){//parameter-->inputs
    console.log(msg)
    // console.log("learning js")
  }

  myfunction("i love javascript");//function invoke
  //function parameters are local variable of scope and they are valid in block scope



  // const sum=(a,b)=> {
  // s=a+b;
  // console.log(s);
  // };


  // sum(9,8);

  // const arrowmultiplication=(a,b)=>{
  //   m=a*b
  //   console.log(m)
  // };
  //  arrowmultiplication(9,8);



  //  function countvow(str){
  //   let count=0;
  //   for(const char of str){
  //     if(char=='a'||char=='e'||char=='i'||char=='o'||char=='u'){
  //       count++;
  //     }

  //   }
  //   console.log(count);
  //  }
  //  countvow(pratik);



  //  let arr=[1,2,3,4,5];

  //  arr.forEach(function printval(val){
  //   console.log(val);
  //  });

  //another method
  // arr.forEach((val,idx,arr)=>{
  //   console.log(val,idx,arr);
  // });
  // arr.forEach((val)=>{
  //   console.log(val*val);
  // });
  let arr=[2,3,4,5,6,7,8,9];
  let evenarr=arr.filter((val)=>
  {
    return val%2==0;
  });
  console.log(evenarr);


 const output= arr.reduce((prev,curr)=>{
    return prev+curr;
  });
console.log(output);

//largest
const largest= arr.reduce((prev,curr)=>{
    return prev>curr?prev:curr;
  });
console.log(largest);
let n=prompt("ENTER YOUR NUMBER:");
let arra = [];
for(let i=1;i<=n;i++){
  arra[i-1]=i;
}
console.log(arra);
const fact=arra.reduce((prev,curr)=>{
  return prev*curr
})
console.log(fact)

