const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const genString = (symbols, length) => {
    const result = Array.from({ length }, (i) => symbols[getRandomInt(0, symbols.length - 1)]).join("");
    return result;
};

try {
    let symbols = prompt("Введите набор символов, из которых будет сгенерирована строка");
    if (!symbols) {
        throw new Error("Ошибка ввода!");
    }
    let length = prompt("Введите длину этой строки");
    if (!length) {
        throw new Error("Ошибка ввода!");
    }
    length = Number(length);
    if (isNaN(length)) {
        throw new Error("Нужно ввести число!");
    }
    if (length <= 0) {
        throw new Error("Длина должна быть больше нуля!");
    }
    const genedString = genString(symbols, length);
    console.log(genedString);
} catch (e) {
    alert(e);
}
