const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.btn');
let sym = "";
let num1 = 0;
let num2 = 0;
buttons.forEach(function (button) {
    button.addEventListener('click', function () {
        const buttontext = button.value;
        if (buttontext != '+' && buttontext != '/' && buttontext != '*' &&
            buttontext != '-' && buttontext != '=' && buttontext != 'C') {
            display.value += buttontext;
        } else if (buttontext == '+' || buttontext == '/' || buttontext == '*' ||
            buttontext == '-') {
            sym = buttontext;
            num1 = Number(display.value);
            display.value = "";
        } else if (buttontext == '=') {
            num2 = Number(display.value);
            if (sym == '+') {
                display.value = num1 + num2;
                num1 += num2;
            }
            if (sym == '/') {
                 display.value = num1 / num2;
                num1 /= num2; }
            if (sym == '*') { 
                display.value = num1 * num2; 
                num1 *= num2; }
            if (sym == '-') { 
                display.value = num1 - num2; 
                num1 -= num2; }
        } else if (buttontext == 'C') {
            display.value = "";
            num1 = num2 = 0;
            sym = "";
        }
    });

});