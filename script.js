function add (num1,num2){
    return num1+num2;
}
function subtract (num1,num2){
    return num1-num2;
}
function multiply (num1,num2){
    return num1*num2;
}
function divide (num1,num2){
    return num1/num2;
}

let sym = "";
let num1 = 0;
let num2 = 0;
let isclac =  false;

function operate (num1,num2,sym){
    if (sym == '+') {
                return add(num1,num2);
                num1 += num2;
            }
    if (sym == '/') {
                return divide (num1,num2);
                num1 /= num2; }
    if (sym == '*') { 
                return  multiply (num1,num2);
                num1 *= num2; }
    if (sym == '-') { 
                return subtract (num1,num2); 
                num1 -= num2; }
}

function clear(){
            display.value = "";
            num1 = num2 = 0;
            sym = "";
            isclac =  false;
}
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.btn');
buttons.forEach(function (button) {
    button.addEventListener('click', function () {
        const buttontext = button.value;
        if (buttontext != '+' && buttontext != '/' && buttontext != '*' &&
            buttontext != '-' && buttontext != '=' && buttontext != 'C') {
            if (!isclac) display.value += buttontext;
            else {
                display.value = buttontext;
                isclac = false;
            }
            
        } else if (buttontext == '+' || buttontext == '/' || buttontext == '*' ||
            buttontext == '-') {
            if (num1 != 0){
                num2 = Number(display.value);
                display.value = operate(num1,num2,sym);
                isclac = true;
                num1 = operate(num1,num2,sym);
            }else{
            sym = buttontext;
            num1 = Number(display.value);
            isclac = true;
            }
        } else if (buttontext == '=') {
            num2 = Number(display.value);
            display.value = operate(num1,num2,sym);
        } else if (buttontext == 'C') {
            clear();
        }
    });
});
