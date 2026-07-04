const chessFieldTable = document.getElementById("chess-field");

const figures = {
    king: { black: "♚", white: "♔" },
    queen: { black: "♛", white: "♕" },
    rook: { black: "♜", white: "♖" },
    bishop: { black: "♝", white: "♗" },
    knight: { black: "♞", white: "♘" },
    pawn: { black: "♟", white: "♙" },
};

const playerWhite = {
    team: "white",
    pieces: {
        king: ["g1"],
        queen: ["d3"],
        rook: ["f1"],
        bishop: ["g5"],
        knight: ["f3", "d5"],
        pawn: ["a2", "c3", "e4", "f2", "g2", "h3"],
    },
};

const playerBlack = {
    team: "black",
    pieces: {
        king: ["g8"],
        queen: ["d8"],
        bishop: ["e7"],
        knight: ["c6"],
        pawn: ["a7", "b7", "c7", "d6", "e5", "g7", "h7"],
    },
};

const convertFromSymbolToCoord = (symbol) => {
    switch (symbol) {
        case "a":
            return 0;
        case "b":
            return 1;
        case "c":
            return 2;
        case "d":
            return 3;
        case "e":
            return 4;
        case "f":
            return 5;
        case "g":
            return 6;
        case "h":
            return 7;
        default:
            throw new Error("Неверный символ: " + symbol);
    }
};

const getChessField = (players) => {
    const chessField = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => ""));

    players.forEach((player) => {
        const curTeam = player.team;
        Object.entries(player.pieces).forEach(([name, coords]) => {
            const figure = figures[name][curTeam];
            for (const coord of coords) {
                const [colSymbol, rowSymbol] = coord.split("");

                const column = convertFromSymbolToCoord(colSymbol);
                const row = Number(rowSymbol) - 1;

                if (isNaN(row) || row < 0 || row > 7) {
                    throw new Error(`Неверная координата строки: "${rowSymbol}" в поле "${coord}"`);
                }

                if (chessField[row][column] !== "") {
                    const existingFigure = chessField[row][column];
                    throw new Error(
                        `Нельзя поставить фигуру "${figure}" (${team}) на поле "${coord}", которое уже занято фигурой "${existingFigure}".`,
                    );
                }

                chessField[row][column] = figure;
            }
        });
    });

    return chessField;
};

const chessFieldDisplay = () => {
    const chessField = getChessField([playerBlack, playerWhite]);

    let tableHTML = `
        <thead>
            <tr>
                <th></th>
                <th>a</th>
                <th>b</th>
                <th>c</th>
                <th>d</th>
                <th>e</th>
                <th>f</th>
                <th>g</th>
                <th>h</th>
            </tr>
        </thead>
        <tbody>
    `;

    for (let i = 0; i < chessField.length; i++) {
        tableHTML += `
            <tr>
                <td><strong>${i + 1}</strong></td>
                <td>${chessField[i][0]}</td>
                <td>${chessField[i][1]}</td>
                <td>${chessField[i][2]}</td>
                <td>${chessField[i][3]}</td>
                <td>${chessField[i][4]}</td>
                <td>${chessField[i][5]}</td>
                <td>${chessField[i][6]}</td>
                <td>${chessField[i][7]}</td>
            </tr>
        `;
    }

    tableHTML += `</tbody>`;

    chessFieldTable.innerHTML = tableHTML;
};

chessFieldDisplay();
