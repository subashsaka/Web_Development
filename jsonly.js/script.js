// let skills = ["HTML", "CSS", "JavaScript"];

// for (let skill of skills) {
//     console.log(skill);
// }


// let skillss = ["HTML", "CSS", "JavaScript"];

// for (let skill of skillss) {
//     console.log(skill);
// }

// let skillss = ["HTML", "CSS", "JavaScript"];
// skillss.push("React")
// skillss.pop()

// console.log(skillss)
 
 //let a = document.querySelector(".lol")
// // a.textContent='su b ash'

// // function abc(){
// //     a.textContent='su bash'
// // }
// // let btn = document.querySelector("#btn");

// // btn.addEventListener("click", function(){
// //     console.log("Button clicked!");
// // });
// let a = document.querySelector(".lo")
// let b = document.querySelector('.lol')
//  a.addEventListener("click",function(){
//     document.body.style.backgroundColor = 'red'
//     b.innerHTML='sharvani thopu'

// });
//EVENTS
// let btn = document.querySelector("#btn");

// btn.addEventListener("click", function(){
//    console.log("Button clicked!");
// });
//async
// console.log("Start");

// setTimeout(function(){
//     console.log("Hello after 2 seconds");
// }, 2000);

// console.log("End");
let p = new Promise(function(resolve, reject){

    let a = 1+3

    if(a==2){
        resolve("success");
    }
    else{
        reject("Task failed");
    }

});
p
.then(function(message){
    console.log(message);
})
.catch(function(message){
    console.log(message);
});


//arrow functions
const add = (a,b)=> a+b;
console.log(add(2,1))

//destructuring
let user = {
  name: "Subash",
  age: 22,
  city: "Chennai"
};
let {name, age, city} = user;
console.log(name);
