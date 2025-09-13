//User
const _user = document.getElementById("user");
const _password = document.getElementById("password");
const _btn = document.getElementById("login");
const _btnRegister = document.getElementById("register");

//Valid fields
let admin = "admin";
let passwordAdmin = "1a2334";

//Register
const _registerUser = document.getElementById("registerUser");
const _passwordRegister = document.getElementById("password");
const _verifiedPassword = document.getElementById("verifiedPassword");
const _email = document.getElementById("email");
const _gender = document.getElementById("gender");
const _birthDate = document.getElementById("birthDate");
const _city = document.getElementById("city");
const countryOfResidence = document.getElementById("countryOfResidence");
const _registerButton = document.getElementById("registerButton");
const _registerForm = document.getElementById("register-form");

// Login
_btn.addEventListener("click", () => {
  if (_user.value.trim() === "" || _password.value.trim() === "") {
    alert("Empty fields");
  } else if (_user.value !== admin || _password.value !== passwordAdmin) {
    alert("Invalid fields");
  } else {
    alert("welcome");
  }
});

// Ir a registro
_btnRegister.addEventListener("click", () => {
  location.href = "register.html";
});

// Register validation
_registerButton.addEventListener("click", () => {

  const inputs = _registerForm.querySelectorAll("input");

  for (let i = 0; i < inputs.length; i++) {
    let value = inputs[i].value.trim(); 

    if (value === "") {
      alert("Empty field: " + inputs[i].id);
      return;
    }
  }

  const password = _passwordRegister.value.trim();
  const verifiedPassword = _verifiedPassword.value.trim();

  if (password !== verifiedPassword) {
    alert("Passwords do not match");
    return;
  }

  alert("Register successful!");
});
