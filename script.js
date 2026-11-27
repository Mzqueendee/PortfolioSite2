// PROJECT FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project");

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const category = button.dataset.category;

            projects.forEach(project => {

                if (
                    category === "all" ||
                    project.dataset.category === category
                ) {
                    project.style.display = "block";
                } else {
                    project.style.display = "none";
                }

            });

        });

    });
}


// CONTACT FORM VALIDATION

const form = document.querySelector("#contact-form");

if (form) {

    const nameField = document.querySelector("#name");
    const emailField = document.querySelector("#email");
    const messageField = document.querySelector("#message");

    form.addEventListener("submit", function (event) {

        let valid = true;

        document.querySelector("#name-error").textContent = "";
        document.querySelector("#email-error").textContent = "";
        document.querySelector("#message-error").textContent = "";

        if (nameField.value.trim() === "") {
            document.querySelector("#name-error").textContent =
                "Name is required.";
            valid = false;
        }

        if (emailField.value.trim() === "") {
            document.querySelector("#email-error").textContent =
                "Email is required.";
            valid = false;
        }

        if (messageField.value.trim() === "") {
            document.querySelector("#message-error").textContent =
                "Message is required.";
            valid = false;
        }

        if (!valid) {
            event.preventDefault();
        }
    });

    nameField.addEventListener("input", function () {
        if (nameField.value.trim() !== "") {
            document.querySelector("#name-error").textContent = "";
        }
    });

    emailField.addEventListener("input", function () {
        if (emailField.value.trim() !== "") {
            document.querySelector("#email-error").textContent = "";
        }
    });

    messageField.addEventListener("input", function () {
        if (messageField.value.trim() !== "") {
            document.querySelector("#message-error").textContent = "";
        }
    });
}