function moveRandomEl(elm) {
    elm.style.position = "absolute";

    elm.style.top = Math.floor(Math.random() * 80 + 10) + "%";
    elm.style.left = Math.floor(Math.random() * 80 + 10) + "%";
}

const moveRandom = document.getElementById("move-random");

moveRandom.addEventListener("mouseenter", function () {
    moveRandomEl(moveRandom);
});
