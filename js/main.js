console.log(window);
console.log(document);
function myFunction() {
    window.open("https://www.w3schools.com", "_blank", "width=500,height=500,top=0,left=100");
}



console.log("Width: " + window.innerWidth + " Height: " + window.innerHeight);
console.log("Width: " + window.outerWidth + " Height: " + window.outerHeight);



// var x = confirm("Press a button!\nEither OK or Cancel.");


// console.log(x);
console.log(window.frameElement);
console.log(window.frames);
// window.history.go()


const cssObj = window.getComputedStyle(document.getElementById("test"));

let bgColor = cssObj.getPropertyValue("background-color");

console.log(cssObj);
console.log(bgColor);

// Local storage && Session storage && Cookies

localStorage.setItem("name", "John");
localStorage.setItem("age", "30");

let name = localStorage.getItem("name");
let age = localStorage.getItem("age");
console.log(name, age);
console.log("Local  => " + localStorage.key(0));


function remove() {
    // localStorage.removeItem("name");
    localStorage.clear();
}


// sessionStorage.setItem("sessionName", "Doe");
// sessionStorage.setItem("sessionAge", "25");


document.cookie = "username=John Doe; expires=18 Dec 2024 12:00:00 UTC";
console.log(navigator.onLine);


let text;
if (window.top != window.self) {
    text = "This is not the topmost window! Am I in a frame?";
} else {
    text = "This is the topmost window!";
}

console.log(text);
