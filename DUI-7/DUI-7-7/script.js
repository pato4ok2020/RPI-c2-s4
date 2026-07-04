const areStringsHaveEqualSymbols = (string1, string2) => {
    for (el of string1) {
        if (!string2.includes(el)) {
            return false;
        }
    }

    for (el of string2) {
        if (!string1.includes(el)) {
            return false;
        }
    }

    return true;
};

const string1 = prompt("Введите строку 1!");
const string2 = prompt("Введите строку 2!");
alert(areStringsHaveEqualSymbols(string1, string2));
