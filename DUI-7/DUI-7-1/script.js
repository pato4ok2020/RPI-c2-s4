const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min - 1)) + min + 1;
const targetNumber = getRandomInt(0, 11);

let curNumber;
while (true) {
    curNumber = prompt("Введите число: ");
    if (!curNumber) {
        alert("Ошибка ввода!");
        continue;
    }
    curNumber = Number(curNumber);
    if (isNaN(curNumber)) {
        alert("Вы ввели не число!");
        continue;
    }
    if (curNumber < 1 || curNumber > 10) {
        alert("Вводите числа от 1 до 10!");
        continue;
    }
    if (curNumber === targetNumber) {
        alert("Вы угадали!");
        break;
    }
    if (curNumber < targetNumber) {
        alert("Введите число побольше");
    } else {
        alert("Введите число поменьше");
    }
}
