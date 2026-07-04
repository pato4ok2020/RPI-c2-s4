const arrayInputForm = document.getElementById("array_input_form");
const number1Input = document.getElementById("number1");
const number2Input = document.getElementById("number2");
const stepInput = document.getElementById("step");
const resultParagraph = document.getElementById("result");

arrayInputForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const number1 = Number(number1Input.value);
    const number2 = Number(number2Input.value);
    const step = Number(stepInput.value);
    if (isNaN(number1) || isNaN(number2) || isNaN(step)) {
        alert("Вы ввели не число!");
        return;
    }

    if (step == 0) {
        alert("Шаг не может быть равен нулю!");
        return;
    }

    const [start, end] = number1 > number2 ? [number2, number1] : [number1, number2];
    const length = Math.floor((end - start) / Math.abs(step)) + 1;
    const array =
        step > 0
            ? Array.from({ length }, (_, i) => start + step * i)
            : Array.from({ length }, (_, i) => end + step * (length - i - 1));
    resultParagraph.innerHTML = array.join(", ");
});
