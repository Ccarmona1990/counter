
/*
=============== 
Global
===============
*/

function getElement(element) {
    return document.querySelector(element);   
}

/*
=============== 
Counter
===============
*/

function counter1() {
const decrease = getElement('#decrease');
const reset = getElement('#reset');
const increase = getElement('#increase');
const number = getElement('.number');
let num = 0;

number.textContent = num;
colorizer();

// decrease btn

decrease.addEventListener("click", function () {

    let decreaser = num -= 1;
    colorizer();
    number.textContent = decreaser;
    return decreaser;
    
});

// reset btn

reset.addEventListener("click", function () {
    let reseter = num = 0;
    colorizer();
    number.textContent = reseter;
    return reseter;
});

// Increase btn
increase.addEventListener("click", function () {
    let increaser = num += 1;
    colorizer();
    number.textContent = increaser;
    return increaser;
});

function colorizer () {
    if (num > 0){
    number.style.color = "green";
} if (num < 0){
    number.style.color = "red";
}  if (num === 0){
    number.style.color = "black";
}}
}
counter1();


// Teacher's Solution

function counter2() {
    const btns = document.querySelectorAll('.btn');
const number = getElement('.number');
let num = 0;

number.textContent = num;
number.style.color = 'black';

btns.forEach(function (btn) {
    btn.addEventListener('click', function (event) {
        const styles = event.currentTarget.classList; 
        if (styles.contains("decrease")) {
            num--;
        } else if (styles.contains("increase")) {
            num++;
        } else {
            num = 0;
        } if (num > 0) {
            number.style.color = 'green';
        } if (num < 0) {
            number.style.color = 'red';
        } if (num === 0) {
            number.style.color = 'black';
        }
        number.textContent = num;
    })
    
});
}
// counter2();
