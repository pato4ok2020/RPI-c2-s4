const battlefield = Array.from({ length: 10 }, () => Array.from({ length: 10 }, () => " "));
let amountShips = 4;
const ships = Array.from({ length: amountShips }, () => undefined);

const inputCoords = (promptMessage, isFire = false) => {
    while (true) {
        const coords = prompt(promptMessage).split(" ");
        if (coords.length != 2) {
            alert("Неверный ввод! Попробуйте снова");
            continue;
        }
        const [x, y] = coords.map((coord) => Number(coord) - 1);
        if (isNaN(x) || isNaN(y) || x < 0 || y < 0 || x > 9 || y > 9) {
            alert("Неверный ввод! Попробуйте снова");
            continue;
        }
        if (!isFire && !checkArea(x, y)) {
            alert("Нельзя размещать корабли вплотную!");
            continue;
        }
        if (isFire && battlefield[x][y] != " ") {
            alert("Нельзя бить уже в подбитую клетку!");
            continue;
        }
        return [x, y];
    }
};

const checkArea = (x, y) => {
    for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
            if (dx === 0 && dy === 0) {
                continue;
            }
            curX = x + dx;
            curY = y + dy;
            if (curX < 0 || curX > 9 || curY < 0 || curY > 9) {
                continue;
            }
            if (ships.find((ship) => ship && ship[0] == curX && ship[1] == curY)) {
                return false;
            }
        }
    }
    return true;
};

const fillArea = (x, y) => {
    for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
            if (dx === 0 && dy === 0) {
                continue;
            }
            curX = x + dx;
            curY = y + dy;
            if (curX < 0 || curX > 9 || curY < 0 || curY > 9) {
                continue;
            }
            battlefield[curX][curY] = ".";
        }
    }
};

const printBattlefield = () => {
    header = "   | 1  | 2  | 3  | 4  | 5  | 6  | 7  | 8  | 9  | 10 ";
    console.log(header);
    battlefield.forEach((row, i) => {
        console.log("-".repeat(header.length));
        let rowNumber = `${i + 1}  |`;
        if (i === 9) rowNumber = "10 |";
        console.log(
            `${rowNumber} ${row[0]}  | ${row[1]}  | ${row[2]}  | ${row[3]}  | ${row[4]}  | ${row[5]}  | ${row[6]}  | ${row[7]}  | ${row[8]}  | ${row[9]}  `,
        );
    });
};

let x, y;
for (let i = 0; i < 4; i++) {
    [x, y] = inputCoords(`Введите координаты ${i + 1} корабля через пробел (Например: 2 3)`);
    ships[i] = [x, y];
}

let shipIndex;
printBattlefield();
while (amountShips > 0) {
    [x, y] = inputCoords("Введите куда стрелять (наприимер 4 5):", (isFire = true));
    shipIndex = ships.findIndex((ship) => ship && ship[0] == x && ship[1] == y);
    if (shipIndex != -1) {
        battlefield[x][y] = "x";
        fillArea(x, y);
        ships[shipIndex] = undefined;
        amountShips--;
        console.clear();
        console.log("Корабль уничтожен!");
    } else {
        battlefield[x][y] = ".";
        console.clear();
        console.log("Промах");
    }
    printBattlefield();
}

alert("Конец игры, чтобы начать занаво перезагрузите страницу!");
