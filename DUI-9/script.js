const lastNameInput = document.getElementById("last_name");
const firstNameInput = document.getElementById("first_name");

const aboutMeTextarea = document.getElementById("about_me");
const ageInput = document.getElementById("age");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const manRadio = document.getElementById("man");
const womanRadio = document.getElementById("woman");

const advertisingSendingCheckbox = document.getElementById("advetising_sending");
const termsOfServiceCheckbox = document.getElementById("terms_of_service");

const errorSmalls = document.querySelectorAll(".error");

const form = document.querySelector("form");

const alphabet = "ёйцукенгшщзхъфывапролджэячсмитьбюqwertyuiopasdfghjklzxcvbnm";
const digits = "0123456789";

const checkWord = (word) => {
    if (!word) {
        return false;
    }

    for (const symbol of word) {
        if (!alphabet.includes(symbol.toLowerCase())) {
            return false;
        }
    }

    return true;
};

const checkPassword = (password) => {
    let hasDigit = false;
    let hasLetter = false;
    for (const symbol of password) {
        if (!hasDigit && digits.includes(symbol)) {
            hasDigit = true;
        } else if (!hasLetter && alphabet.includes(symbol)) {
            hasLetter = true;
        }
        if (hasDigit && hasLetter) {
            break;
        }
    }
    return hasDigit && hasLetter;
};

form.addEventListener("submit", (e) => {
    e.preventDefault();

    errorSmalls.forEach((errorSmall) => (errorSmall.textContent = ""));

    let hasError = false;
    const lastName = lastNameInput.value.trim();
    if (!checkWord(lastName)) {
        hasError = true;
        const lastNameErrorSmall = lastNameInput.nextElementSibling;
        lastNameErrorSmall.textContent = "Фамилия должна быть не пустой и состоять из букв!";
    }

    const firstName = firstNameInput.value.trim();
    if (!checkWord(firstName)) {
        hasError = true;
        const firstNameErrorSmall = firstNameInput.nextElementSibling;
        firstNameErrorSmall.textContent = "Имя должно быть не пустым и состоять из букв!";
    }

    const age = Number(ageInput.value);
    if (isNaN(age) || age < 14 || age > 200) {
        hasError = true;
        const ageErrorSmall = ageInput.nextElementSibling;
        ageErrorSmall.textContent = "Вам должно быть больше 14 и меньше 200!";
    }

    const email = emailInput.value.trim();
    if (!email.includes("@")) {
        hasError = true;
        const emailErrorSmall = emailInput.nextElementSibling;
        emailErrorSmall.textContent = "Некорректный email!";
    }

    const password = passwordInput.value;
    if (password.length < 8) {
        hasError = true;
        const passwordErrorSmall = passwordInput.nextElementSibling;
        passwordErrorSmall.textContent = "Пароль должен содержать не менее 8 символов!";
    } else if (!checkPassword(password)) {
        hasError = true;
        const passwordErrorSmall = passwordInput.nextElementSibling;
        passwordErrorSmall.textContent = "Пароль должен включать цифры и буквы!";
    }

    const termsOfServiceValue = termsOfServiceCheckbox.checked;
    if (!termsOfServiceValue) {
        hasError = true;
        const termsOfServiceErrorSmall = termsOfServiceCheckbox.nextElementSibling.nextElementSibling;
        termsOfServiceErrorSmall.textContent = "Вы должны быть согласны с пользовательским соглашением!";
    }

    if (!hasError) {
        alert("Вы зарегистрированы!");
    }
});
