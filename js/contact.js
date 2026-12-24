const form = document.querySelector("#quote");
const fields = form.querySelectorAll("input, select");
const statusMessage = document.querySelector("#quote-status");
const demoNotice = statusMessage.textContent;

function updateDepartureLimit() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    form.elements.departure.min = `${now.getFullYear()}-${month}-${day}`;
}

function validationError(field) {
    const value = field.value.trim();
    switch (field.name) {
        case "name":
            return value ? "" : "Enter your full name.";
        case "email":
            return field.validity.valid ? "" : "Enter a valid email address.";
        case "phone":
            if (!value) return "";
            const digits = value.replace(/\D/g, "");
            return /^\+?[\d ().-]+$/.test(value) && digits.length >= 7 && digits.length <= 15
                ? "" : "Enter a phone number with 7 to 15 digits.";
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

form.addEventListener("input", () => {
    statusMessage.classList.remove("success");
    statusMessage.textContent = demoNotice;
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    updateDepartureLimit();
    fields.forEach(showError);
    const firstError = form.querySelector('[aria-invalid="true"]');
    statusMessage.classList.toggle("success", !firstError);
    if (firstError) {
        statusMessage.textContent = "Please correct the highlighted fields.";
        firstError.focus();
        return;
    }
    form.reset();
    fields.forEach(field => field.removeAttribute("aria-invalid"));
    statusMessage.textContent = "✅ Your form has been completed successfully!";
});

updateDepartureLimit();
form.noValidate = true;
form.querySelector("button").disabled = false;
