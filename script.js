// Get form elements using DOM
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

// Valid login credentials
const validUsername = "student";
const validPassword = "password123";

// Listen for form submission
loginForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Prevent form from submitting normally

  // Get input values
  const username = usernameInput.value;
  const password = passwordInput.value;

  // Check if fields are empty
  if (!username || !password) {
    showError("Please fill in all fields");
    return;
  }

  // Check credentials
  if (username === validUsername && password === validPassword) {
    showSuccess(username);
  } else {
    showError("Invalid username or password");
  }
});

// Success alert function
function showSuccess(username) {
  Swal.fire({
    icon: "success",
    title: "Login Successful!",
    text: `Welcome, ${username}!`,
    confirmButtonText: "OK",
  });

  // Clear the form
  loginForm.reset();
}

// Error alert function
function showError(message) {
  Swal.fire({
    icon: "error",
    title: "Login Failed",
    text: message,
    confirmButtonText: "Try Again",
  });
}
