let body = document.querySelector("body");
let changerBoutton = document.querySelector("#boutton");

changerBoutton.addEventListener("click", function () {
    body.classList.toggle("dark");
});