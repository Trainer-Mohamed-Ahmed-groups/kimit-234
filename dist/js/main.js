// DOM : Document object model

console.log(window);
console.log(window.document);
console.log(document);
console.log(document.head);
console.log(document.body);
console.log(document.forms);
console.log(document.images);
console.log(document.characterSet);
console.log(document.scripts);
console.log(document.styleSheets);

console.log(document.getElementById('testId'));
console.log(document.getElementsByClassName('testClass'));
console.log(document.getElementsByTagName('p'));
var myInputs = document.getElementsByName('username')
console.log(myInputs);
console.log(myInputs[0]);
console.log("*****************");
console.log(myInputs[0].getAttribute('type'));
function setAttr() {
    myInputs[1].setAttribute('custom-attribute', 'Mohamed')
}
console.log("*****************");
console.log(document.querySelectorAll('.parent > p'));
console.log(document.querySelectorAll('.text'));
console.log(document.querySelector('.parent > p'));
console.log(document.querySelector('#testId'));
console.log(document.querySelector('#no'));
// .parent > p


var showBtn = document.getElementById('showBtn'),
    passwordInput = document.querySelector('#passwordInput');

console.log(showBtn);
console.log(passwordInput);

function showHidePassword() {
    if (passwordInput.getAttribute("type") === 'password') {
        passwordInput.setAttribute("type", "text")
        showBtn.textContent = "Hide password"
    }
    else {
        passwordInput.setAttribute("type", "password")
        showBtn.textContent = "Show password"
    }
}

var tasksInput = document.getElementById('tasksInput'),
    tasksOutput = document.getElementById('tasksOutput');

console.log(tasksOutput.innerHTML);
console.log(tasksOutput.outerHTML);
console.log(tasksOutput.textContent);
console.log(tasksInput.value);
// tasksInput.value = 'OK'
// tasksOutput.innerHTML = "This is OK"

var addTasks = () => {
    if (tasksInput.value !== '') {
        tasksOutput.innerHTML += `<li class="list-group-item">${tasksInput.value}</li>`
        tasksInput.value = ''
        tasksInput.focus();
    } else {
        alert("Your cannot add an empty task")
    }
}
