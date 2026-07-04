let arr = [[1, 2, 3, 67], [4, 5], [6]];
let sum = 0;

for (const row of arr) {
    for (const el of row) {
        sum += el;
    }
}

console.log(`Сумма = ${sum}`);
