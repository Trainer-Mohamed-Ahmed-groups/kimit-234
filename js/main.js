var parent = document.getElementById("parent")
console.log(parent);

console.log(parent.children);
console.log(parent.childNodes);
console.log(parent.firstElementChild);
console.log(parent.lastElementChild);
console.log(parent.firstChild);
console.log(parent.lastChild);

var externalChild = document.createElement("div");
externalChild.innerHTML = "External"

// parent.appendChild(externalChild)


// parent.insertBefore(externalChild, parent.firstElementChild)
parent.insertBefore(externalChild, parent.children[3])
parent.removeChild(parent.children[0])

console.log("*".repeat(20));
console.log(parent.children[2]);
console.log(parent.children[2].nextElementSibling);
console.log(parent.children[2].previousElementSibling);



var myBtn = document.querySelector('#myBtn');

console.log(myBtn);


function sayHello() {
    console.log("Hello");
}
function sayHello2() {
    console.log("Hello 2");
}

// myBtn.onclick = sayHello;

// myBtn.onclick = sayHello2;

// myBtn.addEventListener('click', sayHello)
// myBtn.addEventListener('click', sayHello2)

// myBtn.addEventListener('dblclick', sayHello)
// myBtn.addEventListener('contextmenu', sayHello)
myBtn.addEventListener('contextmenu', sayHello)



var loaderContainer = document.getElementById("loader_container")

window.addEventListener('load', function () {
    console.log("Loaded");
    loaderContainer.style.display = "none";
})

var output = document.getElementById('output');
// document.querySelector('#myInput').addEventListener('change', (ev) => {
// document.querySelector('#myInput').addEventListener('focus', (ev) => {
// document.querySelector('#myInput').addEventListener('blur', (ev) => {
// document.querySelector('#myInput').addEventListener('keydown', (ev) => {
// document.querySelector('#myInput').addEventListener('keypress', (ev) => {
document.querySelector('#myInput').addEventListener('keyup', (ev) => {
    output.textContent = ev.target.value;
})

document.forms[0].addEventListener('submit', (ev) => {
    ev.preventDefault();
    console.log(ev);
    console.log('Form submitted');
})

function onFunction() {
    document.getElementById("demo").innerHTML = "Your browser is working online.";
}

function offFunction() {
    document.getElementById("demo").innerHTML = "Your browser is working offline.";
}
