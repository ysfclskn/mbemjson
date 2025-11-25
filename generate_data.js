const fs = require('fs');
const path = require('path');

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('');
const extraDays = ["Day 27", "Day 28", "Day 29", "Day 30"];
const allDays = [...letters, ...extraDays];

const goals = [
    "Bugün 10 dakika tefekkür et",
    "1 kişiye iyilik yap",
    "Bir ayet veya hadis oku"
];

const data = {
    alphabet: allDays.map((letter, index) => ({
        letter: letter,
        day: index + 1,
        goals: goals
    }))
};

fs.writeFileSync(path.join(__dirname, 'src/data/alphabet.json'), JSON.stringify(data, null, 2));
console.log('alphabet.json generated');
