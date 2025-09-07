let marks =[97,98,99,95,96];
console.log(marks);
console.log(marks.length);
// array--->objects && key-->index items
// string in js are immutable(can't be changed) but array are not mutable
for(let i=0;i<5;i++){
    console.log(marks[i]);
}

//for of loops
let heros=["ironman","thor","hulk","thanos","strange","spidey"];
for(let hero of heros){
    console.log(hero.toUpperCase());
}
//question
let mark=[85,97,44,37,76,60];
let n=mark.length;
let sum=0;
for(let i=0;i<n;i++){
  sum+=mark[i];
}
let avg=sum/n;
console.log(avg);
//arrays methods-->
/*
Push(): add to end
Pop(): delete from end & return
toString(): coverts array to sting
Concat():join multiple arrays & returns result
unshift():starting add
shift():starting delete
Slice():returns a piece of the arrray{Slice(starting,ending)}
Splice():change original array (add,remove,replace)
*/
let fooditems=["chips","kurkure","biscuits","nachos","pizza"];
fooditems.pop();
console.log(fooditems.toString());
console.log(fooditems.slice(0,4));
fooditems.splice(2,2,"chat","samosa","tikki");
console.log(fooditems);

let arr=[1,2,3,4,5,6,7,8];
arr.splice(2,3,101,102,103)
console.log(arr);