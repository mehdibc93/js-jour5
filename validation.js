const prenom = document.querySelector("#prenom");
const nom = document.querySelector("#nom");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");

const prenomError = document.querySelector("#prenomError");
const nomError = document.querySelector("#nomError");
const emailError = document.querySelector("#emailError");
const passwordError = document.querySelector("#passwordError");
const confirmPasswordError = document.querySelector("#confirmPasswordError");

prenom.addEventListener("input", function () {

  if (prenom.value === "") {
    prenomError.textContent = "Firstname is required";

  } else if (prenom.value.length < 3) {
    prenomError.textContent = "La taille de votre prénom est trop petite";

  } else {
    prenomError.textContent = "";
  }

});

nom.addEventListener("input", function () {

  if (nom.value === "") {
    nomError.textContent = "Lastname is required";

  } else if (nom.value.length < 3) {
    nomError.textContent = "La taille de votre nom est trop petite";

  } else {
    nomError.textContent = "";
  }

});

email.addEventListener("input", function () {

  if (email.value === "") {
    emailError.textContent = "Email is required";

  } else if (
    !email.value.includes("@") ||
    !email.value.includes(".")
  ) {
    emailError.textContent = "Email format is wrong";

  } else {
    emailError.textContent = "";
  }

});

password.addEventListener("input", function () {

  if (password.value === "") {
    passwordError.textContent = "Password is required";

  } else if (password.value.length < 8) {
    passwordError.textContent =
      "Minimum eight characters";

  } else {
    passwordError.textContent = "";
  }

});

confirmPassword.addEventListener("input", function () {

  if (confirmPassword.value === "") {
    confirmPasswordError.textContent =
      "Password confirmation is required";

  } else if (
    confirmPassword.value !== password.value
  ) {
    confirmPasswordError.textContent =
      "Passwords do not match";

  } else {
    confirmPasswordError.textContent = "";
  }

});