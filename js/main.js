'use strict';
//  input >> JavaScript is my favorite language
/*
output >>
1- JavaScript
2- is
3- my
4- favorite
5- language
*/


const converting = (str) => {
    const array = str.split(" ")

    for (let index = 0; index < array.length; index++) {
        const word = array[index];
        console.log(index + 1 + "- " + word)
    }
}


converting("JavaScript is my favorite language")



// Create a function thats have a number lower then 100 then sum all of numbers from ZERO to this number
