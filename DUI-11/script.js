"use strict";

const battlefieldCells = document.querySelectorAll("#battlefield td");
const curPlayerParagraph = document.getElementById("next-player");
const winnerParagraph = document.getElementById("winner");
const amountCrossesCells = document.querySelectorAll("#amount-crosses td");
const amountNoughtsCells = document.querySelectorAll("#amount-noughts td");
const sizeButtons = document.querySelectorAll("#size-buttons button");
const sizeButtonsDiv = document.getElementById("size-buttons");
const logsDiv = document.getElementById("logs");

const gameState = {
    battlefieldArray: Array.from({ length: 3 }, () =>
        Array.from({ length: 3 }, () => {
            return {
                figure: "",
                size: "",
            };
        }),
    ),
    players: {
        cross: {
            name: "Stepan",
            figuresLeft: {
                small: 3,
                normal: 3,
                big: 3,
            },
        },
        nought: {
            name: "Artem",
            figuresLeft: {
                small: 3,
                normal: 3,
                big: 3,
            },
        },
    },
    curSize: "small",
    curPlayer: "cross",
    isGameInProcess: true,
};

const teams = {
    cross: {
        figure: "x",
        rus: "Крестики",
    },
    nought: {
        figure: "o",
        rus: "Нолики",
    },
};

const sizes = {
    small: {
        rus: "Маленький",
    },
    normal: {
        rus: "Средний",
    },
    big: {
        rus: "Большой",
    },
};

const getCellCoords = (cell) => {
    const rowIndex = cell.parentElement.rowIndex;
    const colIndex = cell.cellIndex;

    return [rowIndex, colIndex];
};

const updateBattlefieldTable = () => {
    battlefieldCells.forEach((cell) => {
        const [rowIndex, colIndex] = getCellCoords(cell);
        const { figure, size } = gameState.battlefieldArray[rowIndex][colIndex];

        cell.textContent = figure;

        Object.keys(size).forEach((size) => {
            cell.classList.remove(size);
        });
        if (size) {
            cell.classList.add(size);
        }

        if (figure === "x") {
            cell.classList.remove(teams.nought.figure);
            cell.classList.add(teams.cross.figure);
        } else {
            cell.classList.add(teams.nought.figure);
            cell.classList.remove(teams.cross.figure);
        }
    });
};

const updateFigureBalance = () => {
    amountCrossesCells.forEach((cell) => {
        switch (cell.cellIndex) {
            case 0:
                cell.textContent = gameState.players.cross.figuresLeft.big;
                break;
            case 1:
                cell.textContent = gameState.players.cross.figuresLeft.normal;
                break;
            case 2:
                cell.textContent = gameState.players.cross.figuresLeft.small;
                break;
        }
    });
    amountNoughtsCells.forEach((cell) => {
        switch (cell.cellIndex) {
            case 0:
                cell.textContent = gameState.players.nought.figuresLeft.big;
                break;
            case 1:
                cell.textContent = gameState.players.nought.figuresLeft.normal;
                break;
            case 2:
                cell.textContent = gameState.players.nought.figuresLeft.small;
                break;
        }
    });
};

const updateCurPlayerParagraph = () => {
    const nextTeamRus = teams[gameState.curPlayer].rus;
    curPlayerParagraph.textContent = `Ходят: ${nextTeamRus}`;
};

const checkWinner = () => {
    const { battlefieldArray } = gameState;

    for (let i = 0; i < 3; i++) {
        if (
            battlefieldArray[i][0].figure !== "" &&
            battlefieldArray[i][0].figure === battlefieldArray[i][1].figure &&
            battlefieldArray[i][1].figure === battlefieldArray[i][2].figure
        ) {
            return battlefieldArray[i][0].figure;
        }
    }

    for (let i = 0; i < 3; i++) {
        if (
            battlefieldArray[0][i].figure !== "" &&
            battlefieldArray[0][i].figure === battlefieldArray[1][i].figure &&
            battlefieldArray[1][i].figure === battlefieldArray[2][i].figure
        ) {
            return battlefieldArray[0][i].figure;
        }
    }

    if (
        battlefieldArray[0][0].figure !== "" &&
        battlefieldArray[0][0].figure === battlefieldArray[1][1].figure &&
        battlefieldArray[1][1].figure === battlefieldArray[2][2].figure
    ) {
        return battlefieldArray[0][0].figure;
    }

    if (
        battlefieldArray[0][2].figure !== "" &&
        battlefieldArray[0][2].figure === battlefieldArray[1][1].figure &&
        battlefieldArray[1][1].figure === battlefieldArray[2][0].figure
    ) {
        return battlefieldArray[0][2].figure;
    }

    const hasEmptyCells = battlefieldArray.some((row) => row.some((cell) => cell.figure === ""));

    if (!hasEmptyCells) {
        return "draw";
    }

    return "";
};

const setFigure = (rowIndex, colIndex, figure) => {
    const { curSize, battlefieldArray, players, curPlayer } = gameState;

    battlefieldArray[rowIndex][colIndex] = {
        figure,
        size: curSize,
    };
    if (figure === "x") {
        players.cross.figuresLeft[curSize]--;
    } else {
        players.nought.figuresLeft[curSize]--;
    }
    const log = document.createElement("p");
    log.textContent = `${teams[curPlayer].rus} пошли ${sizes[curSize]} фигурой на клетку ${colIndex + 1} ${rowIndex + 1}`;
    logsDiv.appendChild(log);
};

const clearSizeButtons = () => {
    sizeButtons.forEach((button) => {
        button.classList.remove("checked");
    });
};

const isHasLeftFigures = () => {
    const figures = [
        ...Object.values(gameState.players.cross.figuresLeft),
        ...Object.values(gameState.players.nought.figuresLeft),
    ];

    return figures.reduce((sum, amount) => sum + amount, 0) !== 0;
};

sizeButtonsDiv.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") {
        return;
    }

    switch (e.target.id) {
        case "small-figure":
            gameState.curSize = "small";
            break;
        case "normal-figure":
            gameState.curSize = "normal";
            break;
        case "big-figure":
            gameState.curSize = "big";
            break;
        default:
            return;
    }
    clearSizeButtons();
    e.target.classList.add("checked");
});

document.getElementById("battlefield").addEventListener("click", (e) => {
    const { battlefieldArray, players, curSize } = gameState;
    const curPlayerFigure = teams[gameState.curPlayer].figure;

    if (!gameState.isGameInProcess) {
        return;
    }

    if (e.target.tagName !== "TD") {
        return;
    }

    if (players[gameState.curPlayer][curSize] <= 0) {
        alert("У вас закончились фигуры этого размера - выберите другой размер!");
        return;
    }

    const cell = e.target;
    const [rowIndex, colIndex] = getCellCoords(cell);
    const currentCell = battlefieldArray[rowIndex][colIndex];

    if (currentCell.figure !== "") {
        if (currentCell.figure === curPlayerFigure) {
            return;
        }
        const sizeIndex = Object.keys(sizes).indexOf(currentCell.size);

        if (sizeIndex >= curSize) {
            return;
        }
    }

    setFigure(rowIndex, colIndex, curPlayerFigure);
    gameState.curPlayer = gameState.curPlayer === "cross" ? "nought" : gameState.curPlayer;
    updateBattlefieldTable();
    updateFigureBalance();
    let winner;
    if (!isHasLeftFigures()) {
        winner = "draw";
    } else {
        winner = checkWinner();
    }

    if (winner === "draw") {
        winnerParagraph.textContent = "Ничья";

        gameState.isGameInProcess = false;
    } else if (winner !== "") {
        console.log(Object.entries(teams));
        const teamWinner = Object.entries(teams).find(([key, value]) => value.figure === winner);

        winnerParagraph.textContent = `${teamWinner.rus} победили`;

        gameState.isGameInProcess = false;
    } else {
        updateCurPlayerParagraph();
    }
});

updateCurPlayerParagraph();
updateFigureBalance();
document.querySelector("#size-buttons #small-figure").classList.add("checked");
