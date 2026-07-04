const numberInputForm = document.getElementById("number_input_form");
const numberInput = document.getElementById("number");
const resultParagraph = document.getElementById("result");

numberInputForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const number = Number(numberInput.value);
    if (isNaN(number)) {
        alert("Вы ввели не число!");
        return;
    }

    if (number < 1) {
        alert("Число должно быть больше нуля!");
        return;
    }

    const array = [];
    for (let i = 1; i <= number; i++) {
        array.push(i);
    }
    resultParagraph.innerHTML = array.join(", ");
});
