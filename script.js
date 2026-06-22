function showMessage() {

    let username = document.getElementById("username").value;

    let password = document.getElementById("password").value;

    let role = document.getElementById("role").value;

    // Admin Login
    if (role == "Admin" &&
        username == "admin" &&
        password == "1234") {

        window.location.href = "dashboard.html";
    }

    // Student Login
    else if (role == "Student" &&
             username == "student" &&
             password == "1234") {

        window.location.href = "student-dashboard.html";
    }

    // Invalid Login
    else {

        alert("Invalid Username or Password!");

    }
}

// Dark Theme Function
function toggleTheme() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");

    } else {

        localStorage.setItem("theme", "light");

    }
}

// Theme Save
window.onload = function () {

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark-mode");

    }

}

setInterval(function(){

    let now = new Date();

    document.getElementById("datetime")
    .innerHTML = now.toLocaleString();

},1000);