const sideBar = document.querySelector("#sideBar");
const menuBTN = document.querySelector("#menuBTN");
const closeBTN = document.querySelector("#closeBTN");

menuBTN.addEventListener("click", (e) => {
    e.preventDefault();
    sideBar.style.display = "flex";
})
closeBTN.addEventListener("click", (e) => {
    e.preventDefault();
    sideBar.style.display = "none";
})