


class Tree {

    constructor(type, age) {
        this.age = age;
        this.type = type;

    }


    getFruit() {
        if (this.type == "mango" || this.type == "apple") {
            console.log(this.type + " fruit");
        } else {
            console.log("No Fruit");
        }
    }
}

let mangoTree1 = new Tree("mango", 10);
mangoTree1.getFruit();
let anotherTree1 = new Tree("idontknowman", 1);
anotherTree1.getFruit();



function color(){
    let element = document.getElementById('body')
    if(element.style.backgroundColor == "pink"){
        element.style.backgroundColor ="white";
    }else{element.style.backgroundColor = "pink"};
}

