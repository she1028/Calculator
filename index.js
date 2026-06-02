let display = document.getElementById('display');
let history = [];

function append(value){
    display.value +=value;
}
function operators(value){
    display.value += value;
}
function acbtn(){
    display.value = '';
}
function delbtn(){
    display.value = display.value.slice(0, -1);
}
function calculate() {
    try {
        let result = eval(display.value);
        history.push(display.value + " = " + result);
        display.value = result;
    } catch {
        display.value = "Error";
    }
}
// history display coming soon