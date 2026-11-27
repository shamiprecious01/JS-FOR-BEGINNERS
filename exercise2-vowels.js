const word = "javascript";
const vowels = "aeiou";
let count = 0;

for (let letter of word.toLowerCase()) {
    if (vowels.includes(letter)) {
        count++;
    }
}

console.log("Number of vowels: " + count);