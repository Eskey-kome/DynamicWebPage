// Get elements
const form = document.getElementById("myForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const togglePasswordButton = document.getElementById("togglePassword");
const openModalButton = document.getElementById("openModal");
const modal = document.getElementById("myModal");
const closeModalSpan = document.getElementsByClassName("close")[0];

// Custom form validation
form.addEventListener("submit", (event) => {
    // Prevent default form submission
    event.preventDefault();

    // Get input values
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // Validate inputs
    if (username === "") {
        alert("Please enter a username");
        return;
    }
    if (password === "") {
        alert("Please enter a password");
        return;
    }

    // Form is valid, submit it
    console.log("Form submitted!");
});

// Toggle password visibility
togglePasswordButton.addEventListener("click", () => {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
});

// Open modal
openModalButton.addEventListener("click", () => {
    modal.style.display = "block";
});

// Close modal
closeModalSpan.addEventListener("click", () => {
    modal.style.display = "none";
});

// Close modal when clicking outside
window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});