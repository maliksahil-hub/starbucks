const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username === "starbucks" && password === "coffee") {
        message.style.color = "green";
        message.textContent = "Login Successful! Redirecting...";
        setTimeout(() => {
            window.location.href = "dashboard.html"; // Next page
        }, 1500);
    } else {
        message.style.color = "red";
        message.textContent = "Invalid username or password!";
    }
});
