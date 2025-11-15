class tree {
    constructor(type , age) {
        this.age = age;
        this.type = type;
    }
    getFruit(){
        if(this.type=="mango" || this.type=="apple"){
             console.log(this.type + " Fruit");;
        }else{
             console.log("No Fruit");
        }
    }
}

let  mangotree1 = new tree("mango",10);
mangotree1.getFruit();
let anothertree1 = new tree("Idontknow",5);
anothertree1.getFruit();
class Shape {
    constructor(s1,s2 = -1){
        this.s1 = s1;
        this.s2 = s2;
    }
    area() {
        if(this.s2 == -1){
           return (3.14*this.s1*this.s1);
        }else {
            return this.s2 * this.s1;
        }
    }
}

let circle = new Shape(10);
console.log(circle.area());
function changecolor() {
    let button = document.querySelector("button");
    button.style.backgroundColor = 'red';
}
