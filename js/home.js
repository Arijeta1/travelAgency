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

/*Pjesa e shtimit te kartelave te section 4*/
const reviews = [
    {
        name: "Elira M.",
        destination: "Albanian Riviera",
        comment: "We would never have found those coves on our own. Every detail was just right.",
        rating: 5
    },

    {
        name: "Arben & Teuta",
        destination: "Albanian Alps & Theth",
        comment: "The guesthouse, the food, the guide. Everything felt authentic. We’ll definitely be back.",
        rating: 5
    },

    {
        name: "Marco R.",
        destination: "Kotor & Budva",
        comment: "The trip was well organized, and the team answered every question right away.",
        rating: 5
    },

    {
        name: "Sara K.",
        destination: "Prizren",
        comment: "The old town was beautiful and the local food was amazing.",
        rating: 5
    },

    {
        name: "Daniel B.",
        destination: "Rugovë",
        comment: "The mountains were breathtaking. A perfect escape into nature.",
        rating: 5
    },

    {
        name: "Anna L.",
        destination: "Ulqin",
        comment: "Beautiful beaches, friendly people and a wonderful summer experience.",
        rating: 5
    }
];

let reviewsContainer = document.getElementById("reviewsContainer");

let showReviews = document.getElementById("showReviews");

let numriReviews = 3;

function shfaqReviews() {

    reviewsContainer.textContent = "";

    for (let i = 0; i < numriReviews; i++) {

        let review = reviews[i];

        let figure = document.createElement("figure");
        figure.className = "home-review";

        let stars = document.createElement("p");
        stars.className = "home-review-stars";

        stars.textContent = "★".repeat(review.rating);

        stars.setAttribute("role", "img");
        stars.setAttribute("aria-label", review.rating + " out of 5 stars");

        let comment = document.createElement("blockquote");
        comment.textContent = "“" + review.comment + "”";

        let caption = document.createElement("figcaption");

        let name = document.createElement("strong");
        name.textContent = review.name;

        caption.appendChild(name);
        caption.append(" · " + review.destination);

        figure.appendChild(stars);
        figure.appendChild(comment);
        figure.appendChild(caption);

        reviewsContainer.appendChild(figure);
    }
}

shfaqReviews();

showReviews.addEventListener("click", function() {

    if (numriReviews == 3) {

        numriReviews = reviews.length;

        showReviews.textContent = "Show Less";

        showReviews.setAttribute("aria-expanded", "true");

    } else {

        numriReviews = 3;

        showReviews.textContent = "Show More Reviews";

        showReviews.setAttribute("aria-expanded", "false");
    }

    shfaqReviews();

});

/*pjesa e jquery */

// FAQ - jQuery

$(document).ready(function() {

    $(".faq-question").on("click", function() {

        $(this).next(".faq-answer").slideToggle(300);

        $(this).toggleClass("active");

        if ($(this).hasClass("active")) {

            $(this).find(".faq-icon").text("-");

            $(this).attr("aria-expanded", "true");

        } else {

            $(this).find(".faq-icon").text("+");

            $(this).attr("aria-expanded", "false");
        }

    });

});