const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const monster = {
    health: 100,
    damage: getRandomInt(5, 20),
};

const hero = {
    health: 100,
    damage: getRandomInt(5, 20),
};

let curTarget = monster;
let curDamager = hero;
while (monster.health > 0 && hero.health > 0) {
    curTarget.health -= curDamager.damage;
    console.log(
        `${curDamager === monster ? "Монстр" : "Герой"} атаковал`,
        `${curTarget === monster ? "монстра" : "героя"} и нанес`,
        `${curDamager.damage} урона.\n`,
        `Теперь у ${curTarget === monster ? "мостра" : "героя"} ${curTarget.health} хп`,
    );
    [curTarget, curDamager] = [curDamager, curTarget];
}

if (hero.health <= 0) {
    switch (getRandomInt(1, 3)) {
        case 1:
            console.log("Лок’тар огар!");
            break;
        case 2:
            console.log("За орду!");
            break;
        case 3:
            console.log("Да воцарится хаос!");
            break;
    }
} else {
    switch (getRandomInt(1, 3)) {
        case 1:
            console.log("За честь и отвагу!");
            break;
        case 2:
            console.log("Победа!");
            break;
        case 3:
            console.log("За Лордерон!");
            break;
    }
}
