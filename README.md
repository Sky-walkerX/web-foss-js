## SUBMIT YOUR PR IN A FOLDER NAMED WITH YOUR ROLL NUMBER

<!----HTML CODE---->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="index.css">
</head>
<body>
    <h1 class="hello" id="heading">Heading1</h1>
    <p class="para">Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti fugiat voluptate sunt reprehenderit nulla, obcaecati error repellat cum magni explicabo necessitatibus vel illo repellendus culpa quis nesciunt? Dicta, illum magni?
    Illum vel officia consequuntur tempora ullam ducimus, corporis magni porro praesentium nemo minima odio cum id repellat adipisci, qui laborum nobis a alias? Asperiores dolores laboriosam autem maiores cupiditate pariatur.</p>
    <button id="mybutton" onclick="changecolor()">change color</button>
    <script src="index.js"></script>
</body>
</html>

<!------JAVA SCRIPT------->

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
