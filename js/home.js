let fotot = document.getElementsByClassName("bg-foto");
let i = 0;

setInterval(function() {
    let next = i + 1;

    if (next == fotot.length) {
        next = 0;
    }

    if (fotot[next].complete && fotot[next].naturalWidth > 0) {
        fotot[i].classList.remove("active");
        fotot[next].classList.add("active");

        i = next;
    }
}, 4000);