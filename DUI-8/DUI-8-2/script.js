const dateSort = (dates) => {
    dates = dates.map((date) => (date instanceof Date ? date : new Date(date)));

    for (let i = 0; i < dates.length - 1; i++) {
        for (let j = 0; j < dates.length - 1 - i; j++) {
            if (dates[j] > dates[j + 1]) {
                [dates[j], dates[j + 1]] = [dates[j + 1], dates[j]];
            }
        }
    }

    return dates;
};

let dates = dateSort([
    new Date("2023-03-10T12:30:15.123Z"),
    new Date("2023-01-05T08:15:45.456Z"),
    new Date("2023-12-25T23:59:59.999Z"),
    new Date("2023-07-01T00:00:00.001Z"),
]).map((date) => date.toISOString());
console.log(dates);

dates = dateSort([
    new Date("2023-11-15T10:10:10.100Z"),
    new Date("2023-02-20T09:09:09.090Z"),
    new Date("2023-06-30T23:59:59.999Z"),
    new Date("2023-02-20T09:09:09.089Z"),
]).map((date) => date.toISOString());
console.log(dates);

dates = dateSort([
    new Date("2024-01-01T00:00:00.000Z"),
    new Date("2022-12-31T00:00:00.000Z"),
    new Date("2023-06-15T00:00:00.000Z"),
    new Date("2023-01-01T00:00:00.000Z"),
]).map((date) => date.toISOString());
console.log(dates);

dates = dateSort([
    new Date("2023-01-31T23:59:59.999Z"),
    new Date("2023-02-01T00:00:00.000Z"),
    new Date("2023-02-28T23:59:59.999Z"),
    new Date("2023-03-01T00:00:00.000Z"),
]).map((date) => date.toISOString());
console.log(dates);
