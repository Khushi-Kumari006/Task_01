
let body = document.body;
let input = document.getElementById("taskInput");
let submit = document.getElementById("submitBtn");
let display = document.getElementById("taskDisplay");
let pink = document.querySelector(".pink");
let orange = document.querySelector(".orange");
let lime = document.querySelector(".lime");
let purple = document.querySelector(".purple");
submit.addEventListener("click", function () {
    display.innerText = input.value;
    input.value = "";
});
pink.addEventListener("click", function () {
    body.style.backgroundColor = "pink";
});
orange.addEventListener("click", function () {
    body.style.backgroundColor = "orange";
});
lime.addEventListener("click", function () {
    body.style.backgroundColor = "lime";
});
purple.addEventListener("click", function () {
    body.style.backgroundColor = "purple";
});