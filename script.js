const password = document.getElementById("password");
const length = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const strengthText = document.getElementById("strengthText");

// Character Sets
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+{}[]<>?/|";

// Update slider value
length.addEventListener("input", () => {
    lengthValue.innerText = length.value;
});

// Generate Password
generateBtn.addEventListener("click", generatePassword);

function generatePassword() {

    let characters = "";

    if (uppercase.checked) characters += upperChars;
    if (lowercase.checked) characters += lowerChars;
    if (numbers.checked) characters += numberChars;
    if (symbols.checked) characters += symbolChars;

    if (characters === "") {
        alert("Please select at least one option.");
        return;
    }

    let generatedPassword = "";

    for (let i = 0; i < length.value; i++) {
        generatedPassword += characters.charAt(
            Math.floor(Math.random() * characters.length)
        );
    }

    password.value = generatedPassword;

    checkStrength(generatedPassword);
}

// Password Strength
function checkStrength(pass) {

    let strength = "Weak";
    let color = "red";

    const hasUpper = /[A-Z]/.test(pass);
    const hasLower = /[a-z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);
    const hasSymbol = /[^A-Za-z0-9]/.test(pass);

    if (
        pass.length >= 12 &&
        hasUpper &&
        hasLower &&
        hasNumber &&
        hasSymbol
    ) {
        strength = "Strong";
        color = "green";
    }
    else if (
        pass.length >= 8 &&
        ((hasUpper && hasLower) || (hasNumber && hasSymbol))
    ) {
        strength = "Medium";
        color = "orange";
    }

    strengthText.innerText = strength;
    strengthText.style.color = color;
}

// Copy Password
copyBtn.addEventListener("click", () => {

    if (password.value === "") {
        alert("Generate a password first.");
        return;
    }

    navigator.clipboard.writeText(password.value);

    copyBtn.innerHTML = "Copied ✓";

    setTimeout(() => {
        copyBtn.innerHTML = '<i class="fa-solid fa-copy"></i> Copy';
    }, 2000);

});

// Generate one password on page load
window.onload = generatePassword;