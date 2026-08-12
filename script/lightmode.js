const body = document.body;
const modeToggle = document.getElementById("mode-toggle");
const modeIcon = document.getElementById("mode_icon");

const tema = localStorage.getItem("tema");

if (tema === "light") {
    body.classList.add("light");

    if (modeIcon) {
        modeIcon.classList.replace("fa-moon", "fa-sun");
    }
} else {
    body.classList.remove("light");

    if (modeIcon) {
        modeIcon.classList.replace("fa-sun", "fa-moon");
    }
}

if (modeToggle) {
    modeToggle.addEventListener("click", () => {

        body.classList.toggle("light");

        if (body.classList.contains("light")) {
            localStorage.setItem("tema", "light");

            if (modeIcon) {
                modeIcon.classList.replace("fa-moon", "fa-sun");
            }
        } else {
            localStorage.setItem("tema", "dark");

            if (modeIcon) {
                modeIcon.classList.replace("fa-sun", "fa-moon");
            }
        }
    });
}