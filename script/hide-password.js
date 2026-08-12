const icon1 = document.getElementById("icon1");
const password = document.getElementById("password");

icon1.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        icon1.classList.remove("fa-eye-slash");
        icon1.classList.add("fa-eye");
    } else {
        password.type = "password";
        icon1.classList.remove("fa-eye");
        icon1.classList.add("fa-eye-slash");
    }

});

const icon2 = document.getElementById("icon2");
const confirmPassword = document.getElementById("confirm-password");

icon2.addEventListener("click", function () {

    if (confirmPassword.type === "password") {
        confirmPassword.type = "text";
        icon2.classList.remove("fa-eye-slash");
        icon2.classList.add("fa-eye");
    } else {
        confirmPassword.type = "password";
        icon2.classList.remove("fa-eye");
        icon2.classList.add("fa-eye-slash");
    }
});
