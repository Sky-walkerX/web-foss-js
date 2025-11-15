
// class Tree{
//     constructor ( type , age){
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
// let mangoTree1 = new Tree("mango" ,10);
// mangoTree1.getFruit();

// let anotherTree1 = new Tree("idon'tknowman", 1);
// anotherTree1.getFruit();


// class shape{
//     constructor(s1,s2 = -1){
//         this.s1 = s1 ;
//         this.s2 = s2 ;

//     }
//     area(){
//         if(this.s2 == -1)
//             return 3.14 * this.s1 * this.s1;

//     }
//     else{
//         console.log(this.s1 * this.s2);

//     }
// }
// let ans1 = new shape(10 , 20);
// ans1.area();

function changecolor(){
    let element=document.querySelector("#para");
    element.style.color="green";
    
}
function changecolor1(){
    let element=document.querySelector("#para");
    element.style.color="blue";
    
}
function changecolor2(){
    let element=document.querySelector("#para");
    element.style.color="pink";
    
}