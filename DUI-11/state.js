"use strict";

export const SIZES = { small: 0, normal: 1, big: 2 };
export const SIZE_LABELS = { small: "маленькая", normal: "средняя", big: "большая" };
export const teams = {
    cross: { figure: "x", symbol: "x", label: "Крестики" },
    nought: { figure: "o", symbol: "o", label: "Нолики" },
};

export const makeState = (crossName, nougthName) => {
    return {
        board: Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => ({ figure: "", size: "" }))),

        players: {
            cross: { name: crossName, figuresLeft: { small: 3, normal: 3, big: 3 } },
            nought: { name: nougthName, figuresLeft: { small: 3, normal: 3, big: 3 } },
        },

        curSize: "normal",
        curPlayer: "cross",
        isGameInProcess: true,
    };
};
