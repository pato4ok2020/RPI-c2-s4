const drawCats = (amountCats) => {
    console.log("(=^.^=)".repeat(amountCats));
};

try {
    let amountCats = prompt("Введите кол-во смайлов");
    if (!amountCats) {
        throw new Error("Ошибка ввода!");
    }

    amountCats = Number(amountCats);
    if (isNaN(amountCats) || amountCats < 1) {
        throw new Error("Нужно ввести число больше нуля!");
    }

    drawCats(amountCats);
} catch (e) {
    alert(e);
}
