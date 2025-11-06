function checkPassword() {
    const password = document.getElementById("password").value;
    const result = document.getElementById("result");

    const red = document.getElementById("red");
    const yellow = document.getElementById("yellow");
    const green = document.getElementById("green");

    // Reset circles
    red.className = "circle";
    yellow.className = "circle";
    green.className = "circle";

    result.className = "";

    //Determine password strength
    if (password.length < 6) {
        result.textContent = "Weak - Add more characters for better protection.";
        result.classList.add("weak");
        red.classList.add("active-red");
    }else if (
        password.match(/[A-Z]/) &&
        password.match(/[0-9]/) &&
        password.match(/[@$!%#?&]/)
    ) {
        result.textContent = "Strong - Great! This password is secure.";
        result.classList.add("strong");
        red.classList.add("active-red");
        yellow.classList.add("active-yellow");
        green.classList.add("active-green");
    } else {
        result.textContent = "Moderate - Try adding numbers, symbols, or uppercase letters.";
        result.classList.add("moderate");
        red.classList.add("active-red");
        yellow.classList.add("active-yellow");
    }
}