const arraySort = (array) => {
    const sorted = [...array];
    let buf = 0;
    for (let i = 0; i < sorted.length - 1; i++) {
        buf = i;
        if (sorted[i] % 2 === 0) {
            for (let j = i + 1; j < sorted.length; j++) {
                if (sorted[j] % 2 === 0 && sorted[j] > sorted[buf]) {
                    buf = j;
                }
            }
        } else {
            for (let j = i + 1; j < sorted.length; j++) {
                if (sorted[j] % 2 !== 0 && sorted[j] < sorted[buf]) {
                    buf = j;
                }
            }
        }
        [sorted[i], sorted[buf]] = [sorted[buf], sorted[i]];
    }
    return sorted;
};

console.log(arraySort([10, 3, 6, 1, 8, 5, 4]));
console.log(arraySort([7, 2, 7, 4, 3, 6, 3, 8]));
console.log(arraySort([-5, 0, -2, 7, -3, 4, 1]));
console.log(arraySort([7, 3, 4, 9, 5, 2, 17]));
