"use strict";

import { makeState, teams, SIZES, SIZE_LABELS } from "./state.js";
import { checkWinner, isNoMovesLeft } from "./logic.js";
import { saveStats, renderStats, clearStats } from "./stats.js";
import {
    updateBattlefield,
    updateFigureBalance,
    updateCurPlayerParagraph,
    clearSizeButtons,
    syncSizeButton,
    setFieldError,
    clearFieldError,
} from "./ui.js";

const nicknameForm = document.getElementById("nickname-form");
const gameScreen = document.getElementById("game-screen");
const statsScreen = document.getElementById("stats-screen");

const p1Input = document.getElementById("p1-input");
const p2Input = document.getElementById("p2-input");
const p1Err = document.getElementById("p1-err");
const p2Err = document.getElementById("p2-err");
const sameErr = document.getElementById("same-err");

const curPlayerP = document.getElementById("cur-player");
const winnerP = document.getElementById("winner");
const battlefieldTable = document.getElementById("battlefield");
const battlefieldCells = battlefieldTable.querySelectorAll("td");
const sizeButtonsDiv = document.getElementById("size-buttons");
const sizeButtons = sizeButtonsDiv.querySelectorAll("button");
const amountCrossCells = document.querySelectorAll("#amount-crosses td");
const amountNoughtCells = document.querySelectorAll("#amount-noughts td");
const logsDiv = document.getElementById("logs");
const playAgainBtn = document.getElementById("btn-play-again");
const statsContent = document.getElementById("stats-content");

let gameState = {};
let gameStartTime = 0;

const showScreen = (screen) => {
    [nicknameForm, gameScreen, statsScreen].forEach((s) => s.classList.add("hidden"));
    if (screen) {
        screen.classList.remove("hidden");
    }
};

const clearForm = () => {
    p1Input.value = "";
    p2Input.value = "";
    clearFieldError(p1Input, p1Err);
    clearFieldError(p2Input, p2Err);
    sameErr.textContent = "";
    sameErr.classList.add("hidden");
};

const initGameScreen = () => {
    winnerP.textContent = "";
    playAgainBtn.classList.add("hidden");

    battlefieldCells.forEach((cell) => {
        cell.className = "";
        cell.textContent = "";
    });

    clearSizeButtons(sizeButtons);
    document.getElementById("normal-figure").classList.add("checked");

    updateBattlefield(battlefieldCells, gameState.board);
    updateFigureBalance(amountCrossCells, amountNoughtCells, gameState.players);
    updateCurPlayerParagraph(curPlayerP, gameState);
};

const endGame = (winnerSide) => {
    gameState.isGameInProcess = false;
    curPlayerP.textContent = "";

    const duration = Math.round((Date.now() - gameStartTime) / 1000);

    if (winnerSide) {
        const name = gameState.players[winnerSide].name;
        const sym = teams[winnerSide].symbol;
        winnerP.textContent = `Победа: ${name} (${sym})!`;
        winnerP.className = winnerSide === "cross" ? "cross-color" : "nought-color";
    } else {
        winnerP.textContent = "Ничья!";
        winnerP.className = "";
    }

    saveStats(gameState, winnerSide, duration);
    playAgainBtn.classList.remove("hidden");
};

document.getElementById("btn-play").addEventListener("click", () => {
    clearForm();
    showScreen(nicknameForm);
});

document.getElementById("btn-stats").addEventListener("click", () => {
    renderStats(statsContent);
    showScreen(statsScreen);
});

document.getElementById("btn-back-start").addEventListener("click", () => showScreen(null));
document.getElementById("btn-back-stats").addEventListener("click", () => showScreen(null));
document.getElementById("btn-to-start").addEventListener("click", () => showScreen(null));
p1Input.addEventListener("input", () => clearFieldError(p1Input, p1Err));
p2Input.addEventListener("input", () => clearFieldError(p2Input, p2Err));

document.getElementById("btn-start-game").addEventListener("click", (e) => {
    e.preventDefault();

    const p1 = p1Input.value.trim();
    const p2 = p2Input.value.trim();
    let ok = true;

    clearFieldError(p1Input, p1Err);
    clearFieldError(p2Input, p2Err);
    sameErr.textContent = "";
    sameErr.classList.add("hidden");

    if (p1.length < 2) {
        setFieldError(p1Input, p1Err, "Минимум 2 символа");
        ok = false;
    }

    if (p2.length < 2) {
        setFieldError(p2Input, p2Err, "Минимум 2 символа");
        ok = false;
    }

    if (ok && p1.toLowerCase() === p2.toLowerCase()) {
        sameErr.textContent = "Имена игроков должны отличаться";
        sameErr.classList.remove("hidden");
        ok = false;
    }
    if (!ok) return;

    const crossGoesFirst = Math.random() < 0.5;
    const crossName = crossGoesFirst ? p1 : p2;
    const noughtName = crossGoesFirst ? p2 : p1;

    gameState = makeState(crossName, noughtName);
    gameStartTime = Date.now();
    initGameScreen();
    showScreen(gameScreen);
});

sizeButtonsDiv.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return;

    const map = { "big-figure": "big", "normal-figure": "normal", "small-figure": "small" };
    const size = map[e.target.id];
    if (!size) return;

    gameState.curSize = size;
    clearSizeButtons(sizeButtons);
    e.target.classList.add("checked");
});

battlefieldTable.addEventListener("click", (e) => {
    if (!gameState.isGameInProcess) return;
    if (e.target.tagName !== "TD") return;

    const { curSize, curPlayer, board, players } = gameState;
    const curFigure = teams[curPlayer].figure;
    const row = e.target.parentElement.rowIndex;
    const col = e.target.cellIndex;
    const cell = board[row][col];

    if (players[curPlayer].figuresLeft[curSize] <= 0) {
        alert("У вас закончились фигуры этого размера - выберите другой!");
        return;
    }

    if (cell.figure !== "") {
        if (cell.figure === curFigure) return;

        if (SIZES[curSize] <= SIZES[cell.size]) {
            return;
        }
    }

    board[row][col] = { figure: curFigure, size: curSize };
    players[curPlayer].figuresLeft[curSize]--;

    const logP = document.createElement("p");
    logP.textContent = `${players[curPlayer].name} (${teams[curPlayer].symbol}) - ${SIZE_LABELS[curSize]}, клетка ${row + 1}×${col + 1}`;
    logP.className = curPlayer === "cross" ? "cross-color" : "nought-color";
    logsDiv.appendChild(logP);
    logsDiv.scrollTop = logsDiv.scrollHeight;

    updateBattlefield(battlefieldCells, board);
    updateFigureBalance(amountCrossCells, amountNoughtCells, players);

    const winner = checkWinner(board);
    const noMoves = isNoMovesLeft(gameState);

    if (winner) {
        endGame(winner);
    } else if (noMoves) {
        endGame(null);
    } else {
        gameState.curPlayer = curPlayer === "cross" ? "nought" : "cross";

        const newPlayer = gameState.curPlayer;
        const figsLeft = players[newPlayer].figuresLeft;

        if (figsLeft[gameState.curSize] <= 0) {
            const availableSize = ["big", "normal", "small"].find((sz) => figsLeft[sz] > 0);

            if (!availableSize) {
                endGame(null);
                return;
            }

            gameState.curSize = availableSize;
            syncSizeButton(gameState, sizeButtons);
        }

        updateCurPlayerParagraph(curPlayerP, gameState);
    }
});

playAgainBtn.addEventListener("click", () => {
    const crossName = gameState.players.cross.name;
    const noughtName = gameState.players.nought.name;
    const swap = Math.random() < 0.5;

    gameState = makeState(swap ? noughtName : crossName, swap ? crossName : noughtName);
    gameStartTime = Date.now();
    initGameScreen();
});
