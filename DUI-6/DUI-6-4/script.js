const username = prompt("Введите свое имя:");
const chooses = ["камень", "ножницы", "бумага"];
const results = ["поражение", "ничья", "победа"];
const score = { username: 0, bot: 0 };

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const cycleAdd = (x, add, max) => (x + add) % (max + add);

while (true) {
    const userChoose = prompt("Камень, ножницы или бумага?").trim().toLowerCase();
    if (userChoose === "надоело") {
        break;
    }
    const userChooseNumber = chooses.findIndex((choose) => choose === userChoose);
    if (!userChoose) {
        alert("Попробуйте снова!");
        continue;
    }

    const botChoose = getRandomInt(0, 2);
    let result;
    if (userChooseNumber === botChoose) {
        result = 0;
    } else if (cycleAdd(userChooseNumber, 1, 2) === botChoose) {
        result = 1;
        score.username++;
    } else {
        result = -1;
        score.bot++;
    }
    alert(`Бот выбрал - ${chooses[botChoose]} => ${results[result + 1]}`);
    alert(`${username} - ${score.username} : bot - ${score.bot}`);
}

alert("Игра окончена!");
alert(`Итоговый счет: ${username} - ${score.username} : bot - ${score.bot}`);
