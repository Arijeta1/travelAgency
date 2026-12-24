const butonat = document.querySelectorAll(".zoom");
const dritarja = document.querySelector(".photo-view");
const fotoMadhe = dritarja.querySelector("img");
const mbyll = dritarja.querySelector("button");

// Kur klikohet një foto, e shfaqim në dritare.
butonat.forEach(function (butoni) {
  butoni.addEventListener("click", function () {
    const foto = butoni.querySelector("img");
    fotoMadhe.src = foto.src;
    fotoMadhe.alt = foto.alt;
    dritarja.showModal();
  });
});

mbyll.addEventListener("click", function () {
  dritarja.close();
});
