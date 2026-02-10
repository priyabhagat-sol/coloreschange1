// page load par saved color uthao
let savedColor = localStorage.getItem("bgColor");

if (savedColor) {
    document.body.style.backgroundColor = savedColor;
}

// this is functions call honga color change honga
function changeColor() {

    // current background color check karo
    if (document.body.style.backgroundColor === "lightblue") {
        document.body.style.backgroundColor = "white";
        localStorage.setItem("bgColor", "white");
    } else {
        document.body.style.backgroundColor = "lightblue";
        localStorage.setItem("bgColor", "lightblue");
    }
}
