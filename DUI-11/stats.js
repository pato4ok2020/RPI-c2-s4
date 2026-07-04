"use strict";

const stats = [];

export const saveStats = (gameState, winnerSide, duration) => {
    stats.push({
        crossPlayerName: gameState.players.cross.name,
        noughtPlayerName: gameState.players.nought.name,
        winner: winnerSide,
        duration: duration,
        date: new Date().toISOString(),
    });
};

export const renderStats = (statsContent) => {
    if (stats.length === 0) {
        statsContent.innerHTML = "<p>Партий пока нет</p>";
        return;
    }

    let html = `<table>
        <tr>
            <th>№</th>         
            <th>Крестики</th>  
            <th>Нолики</th>    
            <th>Итог</th>      
            <th>Время</th>     
            <th>Дата</th>      
        </tr>`;

    [...stats].reverse().forEach((g, i) => {
        const num = stats.length - i;

        let result = "Ничья";
        if (g.winner === "cross") result = `${g.crossPlayerName}`;
        if (g.winner === "nought") result = `${g.noughtPlayerName}`;

        const mins = Math.floor(g.duration / 60);
        const secs = g.duration % 60;
        const dur = mins > 0 ? `${mins}м ${secs}с` : `${secs}с`;

        const d = new Date(g.date);
        const dateStr =
            d.toLocaleDateString("ru-RU") + " " + d.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

        html += `<tr>
            <td>${num}</td>
            <td>${g.crossPlayerName}</td>
            <td>${g.noughtPlayerName}</td>
            <td>${result}</td>
            <td>${dur}</td>
            <td>${dateStr}</td>
        </tr>`;
    });

    html += "</table>";
    statsContent.innerHTML = html;
};

export const clearStats = () => {
    stats = [];
};
