const player1 = prompt("Введите имя игрока1:");
const player2 = prompt("Введите имя игрока2:");
const players = [player1, player2];
let curPlayerIndex = 0;
let curPlayer = players[curPlayerIndex];
let curFirstLetter = "";
const validLetters = "ёйцукенгшщзхъфывапролджэюбьтимсчя-";
const invalidFirstLetters = "ъыь";
let namedCities = [];

const isCityValid = (city) => {
    if (invalidFirstLetters.includes(city[0])) return false;
    if ([...city].some((letter) => !validLetters.includes(letter))) return false;
    return true;
};

(async () => {
    const response = await fetch("./by-cities.json");
    let cities = await response.json();

    let city;
    while (true) {
        if (!curFirstLetter) {
            city = prompt(`Ход игрока ${curPlayer}\nВведите любой город`);
        } else {
            city = prompt(`Ход игрока ${curPlayer}\nВведите город на букву "${curFirstLetter}"`);
        }
        if (!city) {
            alert(`Игрок ${curPlayer} проиграл, т. к. ничего не ввел!`);
            break;
        }
        city = city.trim().toLowerCase();
        if (city === "сдаюсь") {
            alert(`Игрок ${curPlayer} сдался!`);
            break;
        }
        if (curFirstLetter && city[0] !== curFirstLetter) {
            alert(
                `Игрок ${curPlayer} проиграл, т. к. ввел город, котороый начинается не на "${curFirstLetter.toLowerCase()}"!`,
            );
            break;
        }
        if (namedCities.some((namedCity) => namedCity === city)) {
            alert(`Игрок ${curPlayer} проиграл, т. к. ввел город, который уже называли"!`);
            break;
        }
        if (!isCityValid(city)) {
            alert(`Игрок ${curPlayer} проиграл, т. к. некорректно ввел название города!`);
            break;
        }
        if (!cities.some(({ name }) => name === city)) {
            alert(`Игрок ${curPlayer} проиграл, т. к. ввел несуществующий город!`);
            break;
        }
        cities = cities.filter(({ name }) => name !== city);
        if (cities.length === 0) {
            alert("Ничья - города кончились!");
            break;
        }
        namedCities = [...namedCities, city];
        curFirstLetter = invalidFirstLetters.includes(city.at(-1)) ? city.at(-2) : city.at(-1);
        curFirstLetter = curFirstLetter && cities.some(({ name }) => name[0] === curFirstLetter) ? curFirstLetter : "";
        curPlayerIndex = (curPlayerIndex + 1) % 2;
        curPlayer = players[curPlayerIndex];
    }

    alert("Игра окончена!");
})();
