const bodyParts = [
    { part: "глаза", sex: "мн" },
    { part: "улыбка", sex: "ж" },
    { part: "волосы", sex: "мн" },
    { part: "кожа", sex: "ж" },
    { part: "голос", sex: "м" },
    { part: "взгляд", sex: "м" },
    { part: "походка", sex: "ж" },
    { part: "смех", sex: "м" },
    { part: "руки", sex: "мн" },
    { part: "губы", sex: "мн" },
];

const adjectives = [
    { м: "прекрасный", ж: "прекрасная", мн: "прекрасные" },
    { м: "очаровательный", ж: "очаровательная", мн: "очаровательные" },
    { м: "нежный", ж: "нежная", мн: "нежные" },
    { м: "яркий", ж: "яркая", мн: "яркие" },
    { м: "тёплый", ж: "тёплая", мн: "тёплые" },
    { м: "волшебный", ж: "волшебная", мн: "волшебные" },
    { м: "завораживающий", ж: "завораживающая", мн: "завораживающие" },
    { м: "мягкий", ж: "мягкая", мн: "мягкие" },
    { м: "сияющий", ж: "сияющая", мн: "сияющие" },
    { м: "великолепный", ж: "великолепная", мн: "великолепные" },
];

const compares = [
    "звезды",
    "весенний цветок",
    "утреннее солнце",
    "лёгкий ветер",
    "сияние луны",
    "летний закат",
    "морская гладь",
    "чистое небо",
    "сладкий мёд",
    "первый снег",
];

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const capitalize = (str) => {
    const [first, ...other] = str;
    return first.toUpperCase() + other.join("").toLowerCase();
};

const getCompliment = () => {
    const bodyPart = bodyParts[getRandomInt(0, bodyParts.length - 1)];
    const adjective = adjectives[getRandomInt(0, adjectives.length - 1)][bodyPart.sex];
    const compare = compares[getRandomInt(0, compares.length - 1)];
    return `${bodyPart.part} ${adjective} как ${compare}`;
};

console.log(capitalize(getCompliment()));
