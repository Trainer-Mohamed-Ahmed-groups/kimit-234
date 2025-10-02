var myHTwo = document.createElement("h2"),
    myText = document.createTextNode('This is from Js'),
    myOutput = document.getElementById('output'),
    myComment = document.createComment("This is comment")


myHTwo.className = 'text-center mt-4'
myHTwo.append(myText);
myOutput.appendChild(myComment)
myOutput.appendChild(myHTwo)

console.log(myHTwo);
console.log(myOutput);


// myOutput.innerHTML = `<h2>This is new Es6</h2>`;

console.log(document.forms);
console.log(document.images);


var myUl = document.getElementById("myUl");

console.log(myUl);
console.log(myUl.children);
console.log(myUl.childNodes);
myUl.style.color = "#F00";
myUl.style.backgroundColor = "rgba(71, 235, 85, 1)";

/////////////////////////////////////////////////////////////////
var classExplain = document.querySelector("#classExplain");

console.log(classExplain);


testBtn.onclick = function (ev) {
    // classExplain.className = 'text-primary';
    console.log(classExplain.classList);
    // classExplain.classList.add('text-white')
    // classExplain.classList.remove('mb-4')
    // console.log(classExplain.classList.contains('bg-success'));
    classExplain.classList.toggle('text-white')
    // console.log(classExplain.classList.items());
    console.log(ev);
}


document.getElementById('myInput').onchange = function (event) {
    console.log(event);
    console.log(event.target.value);
}


var usernameInput = document.getElementById("username"),
    errorOutput = document.getElementById('error');

console.log(usernameInput);
console.log(errorOutput);

document.forms[0].onsubmit = function (ev) {
    if (usernameInput.value.match(/^\+(\d{1,3})[-\s]?(\d{6,12})$/)) {
        alert("OK")
    }
    else {
        ev.preventDefault()
        errorOutput.innerHTML = `${usernameInput.value} Error`;
        errorOutput.classList.add('text-danger')
    }
}


// /^\+(\d{1,3})[-\s]?(\d{6,12})$/

// +20-012101245
