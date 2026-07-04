const unique = (...args) => {
    return [...new Set(args)];
};

console.log(
    unique(
        "23423",
        true,
        false,
        undefined,
        null,
        null,
        null,
        "23423",
        "dsfsdf",
        "aAAAAAAAAAAAAaaaa",
        232.343,
        3434,
        223,
        223,
        223,
    ),
);
