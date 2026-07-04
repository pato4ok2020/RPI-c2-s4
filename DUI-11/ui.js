"use strict";

import { teams, SIZES } from "./state.js";

export const updateBattlefield = (battlefieldCells, board) => {
    battlefieldCells.forEach((cell) => {
        const row = cell.parentElement.rowIndex;
        const col = cell.cellIndex;
        const { figure, size } = board[row][col];

        cell.classList.remove("small", "normal", "big", "cross-color", "nought-color");

        if (figure === "") {
            cell.textContent = "";
        } else {
            cell.textContent = figure;
            cell.classList.add(size);
            cell.classList.add(figure === "x" ? "cross-color" : "nought-color");
        }
    });
};

export const updateFigureBalance = (amountCrossCells, amountNoughtCells, players) => {
    const crossFiguresLeft = players.cross.figuresLeft;
    const noughtFiguresLeft = players.nought.figuresLeft;

    amountCrossCells[0].textContent = crossFiguresLeft.big;
    amountCrossCells[1].textContent = crossFiguresLeft.normal;
    amountCrossCells[2].textContent = crossFiguresLeft.small;

    amountNoughtCells[0].textContent = noughtFiguresLeft.big;
    amountNoughtCells[1].textContent = noughtFiguresLeft.normal;
    amountNoughtCells[2].textContent = noughtFiguresLeft.small;
};

export const updateCurPlayerParagraph = (curPlayerP, gameState) => {
    const p = gameState.curPlayer;
    const name = gameState.players[p].name;
    const sym = teams[p].symbol;

    curPlayerP.textContent = `Ходит: ${name} (${sym})`;
    curPlayerP.className = p === "cross" ? "cross-color" : "nought-color";
};

export const clearSizeButtons = (sizeButtons) => {
    sizeButtons.forEach((b) => b.classList.remove("checked"));
};

export const syncSizeButton = (gameState, sizeButtons) => {
    clearSizeButtons(sizeButtons);
    const btnMap = { big: "big-figure", normal: "normal-figure", small: "small-figure" };
    document.getElementById(btnMap[gameState.curSize]).classList.add("checked");
};

export const setFieldError = (input, errEl, msg) => {
    input.classList.add("input-error");
    errEl.textContent = msg;
    errEl.classList.remove("hidden");
};

export const clearFieldError = (input, errEl) => {
    input.classList.remove("input-error");
    errEl.textContent = "";
    errEl.classList.add("hidden");
};
