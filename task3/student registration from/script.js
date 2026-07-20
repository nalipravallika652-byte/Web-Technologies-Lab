const form = document.getElementById("registrationForm");

const password = document.getElementById("password");

password.addEventListener("input", function () {

    let strength = document.getElementById("strengthBar");

    let value = password.value.length;

    if (value < 4) {
        strength.style.width = "25%";
        strength.style.background = "red";
    }

    else if (value < 8) {
        strength.style.width = "60%";
        strength.style.background = "orange";
    }

    else {
        strength.style.width = "100%";
        strength.style.background = "green";
    }

});

form.addEventListener("submit", function (e) {

    e.preventDefault();

    document.querySelectorAll("small").forEach(s => s.innerHTML = "");

    document.getElementById("success").innerHTML = "";

    let valid = true;

    const name = document.getElementById("name").value.trim();

    const roll = document.getElementById("roll").value.trim();

    const email = document.getElementById("email").value.trim();

    const mobile = document.getElementById("mobile").value.trim();

    const pass = password.value;

    const confirm = document.getElementById("confirmPassword").value;

    const gender = document.querySelector("input[name='gender']:checked");

    const department = document.getElementById("department").value;

    const dob = document.getElementById("dob").value;

    if (name === "") {

        document.querySelectorAll("small")[0].innerHTML = "Enter your full name";

        valid = false;

    }

    if (!/^[A-Za-z0-9]+$/.test(roll)) {

        document.querySelectorAll("small")[1].innerHTML = "Only letters and numbers allowed";

        valid = false;

    }

    if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)) {

        document.querySelectorAll("small")[2].innerHTML = "Invalid email address";

        valid = false;

    }

    if (!/^[0-9]{10}$/.test(mobile)) {

        document.querySelectorAll("small")[3].innerHTML = "Enter exactly 10 digits";

        valid = false;

    }

    if (pass.length < 8) {

        document.querySelectorAll("small")[4].innerHTML = "Minimum 8 characters required";

        valid = false;

    }

    if (pass !== confirm) {

        document.querySelectorAll("small")[5].innerHTML = "Passwords do not match";

        valid = false;

    }

    if (!gender) {

        document.getElementById("genderError").innerHTML = "Select gender";

        valid = false;

    }

    if (department === "") {

        document.getElementById("deptError").innerHTML = "Select department";

        valid = false;

    }

    if (dob === "") {

        document.getElementById("dobError").innerHTML = "Select date of birth";

        valid = false;

    }

    if (valid) {

        document.getElementById("success").innerHTML =
            "🎉 Registration Successful!";

        form.reset();

        document.getElementById("strengthBar").style.width = "0%";

    }

});