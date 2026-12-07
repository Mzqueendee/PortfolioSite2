const form = document.getElementById("contact-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("name-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("phone-error").textContent = "";
    document.getElementById("message-error").textContent = "";

    let valid = true;

    if (nameInput.value.trim() === "") {
        document.getElementById("name-error").textContent =
            "Name is required.";
        valid = false;
    }

    if (emailInput.value.trim() === "") {
        document.getElementById("email-error").textContent =
            "Email is required.";
        valid = false;
    } else if (!emailInput.value.includes("@")) {
        document.getElementById("email-error").textContent =
            "Please enter a valid email address.";
        valid = false;
    }

    if (phoneInput.value.trim() === "") {
        document.getElementById("phone-error").textContent =
            "Phone number is required.";
        valid = false;
    }

    if (messageInput.value.trim() === "") {
        document.getElementById("message-error").textContent =
            "Message is required.";
        valid = false;
    }

    if (!valid) return;

    fetch(
        `https://api.agify.io/?name=${encodeURIComponent(nameInput.value)}`
    )
        .then(response => {
            if (!response.ok) {
                throw new Error("API request failed.");
            }
            return response.json();
        })
        .then(data => {
            document.getElementById("api-result").innerHTML =
                `<p>Fun Fact: People named ${data.name} have an estimated age of ${data.age}.</p>`;
        })
        .catch(error => {
            document.getElementById("api-result").textContent =
                error.message;
        });
});

emailInput.addEventListener("input", function () {
    document.getElementById("email-error").textContent = "";
});
