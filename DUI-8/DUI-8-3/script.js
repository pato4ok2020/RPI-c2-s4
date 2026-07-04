const formatDate = (date, formatString) => {
    let result = formatString
        .replaceAll("гггг", String(date.getFullYear()).padStart(4, "0"))
        .replaceAll("гг", String(date.getFullYear() % 100).padStart(2, "0"))
        .replaceAll("мм", String(date.getMonth() + 1).padStart(2, "0"))
        .replaceAll("дд", String(date.getDate()).padStart(2, "0"))
        .replaceAll("ЧЧ", String(date.getHours()).padStart(2, "0"))
        .replaceAll("ММ", String(date.getMinutes()).padStart(2, "0"))
        .replaceAll("СС", String(date.getSeconds()).padStart(2, "0"))
        .replaceAll("МИЛ", String(date.getMilliseconds()).padStart(3, "0"));
    return result;
};

console.log(formatDate(new Date(2025, 0, 1, 0, 0, 0, 0), "дд/мм/гггг ЧЧ:ММ:СС.МИЛ"));
console.log(formatDate(new Date(2025, 11, 31, 23, 59, 59, 999), "дд.мм.гггг | ЧЧ-ММ-СС"));
console.log(formatDate(new Date(2025, 4, 9, 7, 5, 3, 12), "Сегодня: дд мм гггг года"));
console.log(formatDate(new Date(2025, 9, 15, 14, 30, 45, 250), "ЧЧ:ММ:СС.МИЛ"));
console.log(formatDate(new Date(2025, 2, 3, 10, 10, 10, 10), "гггг-гг | мм"));
console.log(formatDate(new Date(2025, 6, 7, 8, 9, 10, 11), "дд дд/мм мм/гггг гггг"));
console.log(formatDate(new Date(2025, 8, 21, 6, 1, 2, 3), "дд мм гггг | ЧЧ:ММ:СС | МИЛ"));
