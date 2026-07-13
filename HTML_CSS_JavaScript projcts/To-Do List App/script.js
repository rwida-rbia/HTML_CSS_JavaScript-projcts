function Addlist(){

let list = document.getElementById("list").value;
let listBtn = document.getElementById("listBtn");
let Todo_list = document.querySelector(".Todo_list");

if(list === ""){
    alert("Please enter a valid value");
}else{
    let li = document.createElement("li");

    Todo_list.appendChild(li);
    li.textContent = list;

}

}