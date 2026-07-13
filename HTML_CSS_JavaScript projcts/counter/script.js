let number = document.getElementById("number");
let plus = document.getElementById("plus");
let reset = document.getElementById("reset");
let Missing = document.getElementById("Missing");

let counter = 0;
plus.addEventListener('click',function(){
    number.innerHTML = counter++;
});
Missing.addEventListener('click',function(){
    number.innerHTML = counter--;
});
reset.addEventListener('click',function(){
    counter = 0;
    number.innerHTML = counter;
});