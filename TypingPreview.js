const myInput = document.getElementById("myInput");
const par = document.getElementById("par");

myInput.addEventListener("input", event => {
    par.textContent = event.target.value;
});