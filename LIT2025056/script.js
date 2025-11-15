// 1. Get a reference to the button
const button = document.getElementById('colorButton');

// 2. Define the function
function changeBackgroundColor() {
    // Select the <body> element
    const body = document.body;

    // Define a list of colors
    const colors = ['#FF5733', '#33FF57', '#3357FF', '#FF33A1', '#33FFF6'];

    // Get a random color from the list
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    // Set the body's background color
    body.style.backgroundColor = randomColor;

    // You could also change it to a fixed color like:
    // body.style.backgroundColor = 'lightblue';
}

// 3. Attach the event listener
button.addEventListener('click', changeBackgroundColor);