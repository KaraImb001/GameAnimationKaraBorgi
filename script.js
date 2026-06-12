setTimeout(function () {
    document.getElementById("startButton").style.display = "block";
}, 5000);

document.getElementById("startButton").addEventListener("click", function () {
    document.getElementById("scene1").style.display = "none";
    document.getElementById("scene2").style.display = "block";

    this.style.display = "none";

    document.getElementById("choiceButtons").style.display = "block";
});

document.getElementById("gif1Button").addEventListener("click", function () {
    const gif = document.getElementById("standingGif");


    gif.src = "assets/attack animation.gif";


    setTimeout(() => {
        gif.src = "assets/hurt standing animation.gif";
    }, 3000);
});

document.getElementById("gif2Button").addEventListener("click", function () {
    const gif = document.getElementById("standingGif");

    document.getElementById("choiceButtons").style.display = "none";

    gif.src = "assets/Loading animation.gif";

});
