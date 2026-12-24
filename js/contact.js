const form = document.querySelector("#quote");
const fields = form.querySelectorAll("input, select");
const statusMessage = document.querySelector("#quote-status");
const demoNotice = statusMessage.textContent;

function updateDepartureLimit() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    form.elements.departure.min =
    now.getFullYear() + "-" + month + "-" + day;
}

function validationError(field) {
    const value = field.value.trim();
    switch (field.name) {
        case "name":
            return value ? "" : "Enter your full name.";
        case "email":
            return field.validity.valid ? "" : "Enter a valid email address.";
        case "phone":
            if (value === "") {
            return "";
            }
            if (isNaN(value)) {
            return "Please enter only numbers.";
           }
            if (value.length < 7 || value.length > 15) {
            return "Enter a phone number with 7 to 15 digits.";
            }

    return "";
        case "destination":
            return value ? "" : "Choose a destination.";
        case "departure":
            return field.validity.valid ? "" : "Choose today or a future date.";
        case "travelers":
            return field.validity.valid ? "" : "Enter a whole number of at least 1.";
    }
}

function showError(field) {
    const message = validationError(field);
    document.getElementById(field.getAttribute("aria-describedby")).textContent = message;
    field.setAttribute("aria-invalid", String(Boolean(message)));
}

for (const field of fields) {
    const error = document.createElement("span");
    error.id = field.name + "-error";
    error.className = "field-error";
    field.setAttribute("aria-describedby", error.id);
    field.after(error);
    field.addEventListener("input", () => {
        if (field.hasAttribute("aria-invalid")) showError(field);
    });
}

let successTimer;

function restoreNotice() {
    statusMessage.classList.remove("success");
    statusMessage.textContent = demoNotice;
}

form.addEventListener("input", () => {
    clearTimeout(successTimer);
    restoreNotice();
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearTimeout(successTimer);
    updateDepartureLimit();
    fields.forEach(showError);
    let firstError = null;

for (let i = 0; i < fields.length; i++) {
    if (validationError(fields[i]) !== "") {
        firstError = fields[i];
        break;
    }
}
    statusMessage.classList.toggle("success", !firstError);
    if (firstError) {
        statusMessage.textContent = "Please correct the highlighted fields.";
        firstError.focus();
        return;
    }
    form.reset();
    fields.forEach(field => field.removeAttribute("aria-invalid"));
    statusMessage.textContent = "✅ Your form has been completed successfully!";
    successTimer = setTimeout(restoreNotice, 5000);
});

updateDepartureLimit();
form.noValidate = true;
form.querySelector("button").disabled = false;
