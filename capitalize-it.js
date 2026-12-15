// 12/14/2026 - Capitalize It
//
// Given a string title, return a new string formatted in title case using the following rules:
//
//     Capitalize the first letter of each word.
//     Make all other letters in each word lowercase.
//     Words are always separated by a single space.

// My solution:
// Considered edge case where there are numbers or symbols before the first letter of the word.
function titleCase(title) {
    let titleArr = title.split(' ');

    let capArr = [];
    titleArr.forEach(ele => {
        const lowerCaseEle = ele.toLowerCase()
        const wordArr = lowerCaseEle.split('');
        // regex to test if ele (char) is a letter (returns boolean)
        // find method returns 1st element that matches condition given
        // refactored to use findIndex instead of find to grab and reuse index for reassignment of value on line 23
        const indexOfFirstLetter = wordArr.findIndex(ele => /^[a-z]$/i.test(ele));

        wordArr[indexOfFirstLetter] = wordArr[indexOfFirstLetter].toUpperCase();

        if (capArr.length > 0) {
            capArr.push(" ");
        }
        capArr.push(...wordArr);
    })

    return capArr.join('');
}

// AI solution:
function titleCase(title) {
    const words = title.split(' ');

    // map creates a new array by calling a function on every element in an existing array without modifying the original
    const capitalizedWords = words.map(word =>
        word.toLowerCase().replace(/[a-z]/, letter => letter.toUpperCase())
    );

    return capitalizedWords.join(' ');
}
