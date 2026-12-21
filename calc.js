let num1 = document.getElementById('btn-1');
let num2 = document.getElementById('btn-2');
let num3 = document.getElementById('btn-3');
let num4 = document.getElementById('btn-4');
let num5 = document.getElementById('btn-5');
let num6 = document.getElementById('btn-6');
let num7 = document.getElementById('btn-7');
let num8 = document.getElementById('btn-8');
let num9 = document.getElementById('btn-9');
let num0 = document.getElementById('btn-0');
let numAdd = document.getElementById('btn-+');
let numSub = document.getElementById('btn--');
let numMulti = document.getElementById('btn-×');
let numDiv = document.getElementById('btn-÷');
let numClear = document.getElementById('btn-clear');
let numSquare = document.getElementById('btn-²');
let equalTo = document.getElementById('btn-=');
let decimal = document.getElementById('btn-.');
let numRemove = document.getElementById('btn-backspace');

function addNumber(num){
    document.getElementById('numAnswer').textContent += `${num}`;
}
let display = document.getElementById('numAnswer');
function answer(){
    let equation = display.textContent;
    equation = equation.replace(/×/g, '*').replace(/÷/g, '/');
    try{
        let result = new Function('return ' + equation)();
        display.textContent = result;
    }catch(error){
        display.textContent = 'Error';
    }
}
function clear(){
    document.getElementById('numAnswer').textContent = '';
}
function Backspace(){
    display.textContent = display.textContent.slice(0, -1);
} 

num1.addEventListener('click', () => addNumber(1));
num2.addEventListener('click', () => addNumber(2));
num3.addEventListener('click', () => addNumber(3));
num4.addEventListener('click', () => addNumber(4));
num5.addEventListener('click', () => addNumber(5));
num6.addEventListener('click', () => addNumber(6));
num7.addEventListener('click', () => addNumber(7));
num8.addEventListener('click', () => addNumber(8));
num9.addEventListener('click', () => addNumber(9));
num0.addEventListener('click', () => addNumber(0));
numClear.addEventListener('click', clear);
numAdd.addEventListener('click', () => addNumber('+'));
numSub.addEventListener('click', () => addNumber('-'));
numMulti.addEventListener('click', () => addNumber('×'));
numDiv.addEventListener('click', () => addNumber('÷'));
decimal.addEventListener('click', () => addNumber('.'));
equalTo.addEventListener('click', answer);
numRemove.addEventListener('click', Backspace);


