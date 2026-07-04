while (true) {
    const answer = prompt("Что это такое: синий, большой, с усами и полностью набит зайцами?").trim().toLowerCase();
    switch (answer) {
        case "троллейбус":
            alert("Правильно!");
            break;
        case "сдаюсь":
            alert("Правильный ответ: троллейбус.");
            break;
        default:
            alert("Подумай еще.");
            break;
    }
}
