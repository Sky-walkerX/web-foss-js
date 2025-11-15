// class Tree {
//     constructor(type, age){
//         this.age = age;
//         this.type = type;
//     } 


//     getFruit(){
//         if(this.type == "mango" || this.type == "apple"){
//             console.log(this.type + "fruit");
//         }
//         else{
//             console.log("No Fruit");
//         }
//     }
// }

// let mangoTree1 = new Tree("mango", 10);
// mangoTree1.getFruit();

// let anotherTree1 = new Tree("idon'tknowman", 1);
// anotherTree1.getFruit();


// class Shape{
//     constructor(s1,s2=-1){
//         this.s1=s1;
//         this.s2=s2;
//     }
//     area(){
//         if(this.s2==-1){
//             console.log(3.14 * this.s1 * this.s1); 
//         }
//         else {
//             console.log(this.s1*this.s2);
//         }
//     }
// }

// let ans1 = new Shape(10,20);
// ans1.area();

function color(){
    let element=document.querySelector("#para");
    element.style.color="red";
}
function color2(){
    let element=document.querySelector("#para");
    element.style.color="blue";
}
function color3(){
    let element=document.querySelector("#para");
    element.style.color="green";
}
