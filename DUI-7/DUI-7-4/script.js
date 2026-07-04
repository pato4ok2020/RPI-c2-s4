const answers = [
    "Звучит неплохо",
    "Да, это определенно надо сделать",
    "Не думаю, что это хорошая идея",
    "Может, не сегодня?",
    "Компьютер говорит нет",
];

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const ballOfFate = () => {
    let question = prompt("Введите вопрос");
    if (!question || !question.trim()) {
        throw new Error("Введите хоть что-нибудь!");
    }

    return answers[getRandomInt(0, answers.length - 1)];
};

while (true) {
    try {
        alert(ballOfFate());
    } catch (e) {
        alert(e);
    }
}
