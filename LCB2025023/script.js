console.log("Testing bro...");

let name1=(client ? client.name : "Name");
// if(name1) {

// }
let sayhello=name1||"Not found";
console.log(sayhello);



function changeBgColor(){
    let doc=document.querySelector("body");
    doc.style.backgroundColor="red";
}