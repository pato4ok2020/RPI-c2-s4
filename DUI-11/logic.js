"use strict";

import { SIZES, teams } from "./state.js";

const WIN_LINES = [
    [
        [0, 0],
        [0, 1],
        [0, 2],
    ],
    [
        [1, 0],
        [1, 1],
        [1, 2],
    ],
    [
        [2, 0],
        [2, 1],
        [2, 2],
    ],
    [
        [0, 0],
        [1, 0],
        [2, 0],
    ],
    [
        [0, 1],
        [1, 1],
        [2, 1],
    ],
    [
        [0, 2],
        [1, 2],
        [2, 2],
    ],
    [
        [0, 0],
        [1, 1],
        [2, 2],
    ],
    [
        [0, 2],
        [1, 1],
        [2, 0],
    ],
];

export const checkWinner = (board) => {
    for (const line of WIN_LINES) {
        const [a, b, c] = line;
        const fa = board[a[0]][a[1]].figure;
        const fb = board[b[0]][b[1]].figure;
        const fc = board[c[0]][c[1]].figure;
        if (fa && fa === fb && fb === fc) {
            return fa === "x" ? "cross" : "nought";
        }
    }
    return null;
};

export const isNoMovesLeft = (gameState) => {
    const curPlayer = gameState.curPlayer;
    const players = gameState.players;
    const board = gameState.board;

    const availableSizes = [];
    for (const size of ["big", "normal", "small"]) {
        if (players[curPlayer].figuresLeft[size] > 0) {
            availableSizes.push(size);
        }
    }

    if (availableSizes.length === 0) return true;

    for (const size of availableSizes) {
        const sizeValue = SIZES[size];

        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                const cell = board[row][col];

                if (cell.figure === "") {
                    return false;
                }

                if (cell.figure !== players[curPlayer].figure) {
                    const cellSizeValue = SIZES[cell.size];
                    if (sizeValue > cellSizeValue) {
                        return false;
                    }
                }
            }
        }
    }

    return true;
};
