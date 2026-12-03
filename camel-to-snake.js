// 12/02/2026 - Camel to Snake
//
// Given a string in camel case, return the snake case version of the string using the following rules:
//
// - The input string will contain only letters (A-Z and a-z) and will always start with a lowercase letter.
// - Every uppercase letter in the camel case string starts a new word.
// - Convert all letters to lowercase.
// - Separate words with an underscore (_).

// My solution:
function toSnake(camel) {
    let camelArr = camel.split('');
    let spacesCheck = camelArr.filter(char => char === ' ').length;

    if (spacesCheck) {
        return 'Only input strings with no spaces!';
    }

    for (let i = 1; i < camelArr.length; i++) {
        if (camelArr[i].toUpperCase() === camelArr[i]) {
            camelArr[i] = camelArr[i].toLowerCase();
            camelArr.splice(i, 0, "_")
        }
    }

    return camelArr.join('');
}
