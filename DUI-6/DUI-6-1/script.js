const fullNameInput = document.getElementById("full_name");
const fullNameForm = document.getElementById("full_name_form");
let amountWrongAttempts = 0;

fullNameForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullNameArray = fullNameInput.value.split(" ");
    if (fullNameArray.length != 2) {
        if (++amountWrongAttempts >= 3) {
            alert("Это может продолжаться бесконечно, но я железный, мне-то всё равно");
        } else {
            alert("Неверный ввод!");
        }
        return;
    }

    const [lastName, firstName] = fullNameArray;
    if (lastName.length < 1 || firstName.length < 1) {
        if (++amountWrongAttempts >= 3) {
            alert("Это может продолжаться бесконечно, но я железный, мне-то всё равно");
        } else {
            alert("Ваше имя и(или) фамилия состоят из одной буквы? Ой, да ладно!");
        }
        return;
    }

    alert("Все введено верно!");
    amountWrongAttempts = 0;
});
