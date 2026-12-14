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
        // regex to test and if ele(char) is a letter (returns boolean)
        // find method returns 1st element that matches condition given
        const firstLetter = wordArr.find(ele => /^[a-z]$/i.test(ele));

        if (firstLetter) {
            wordArr[wordArr.indexOf(firstLetter)] = firstLetter.toUpperCase();
        }

        if (capArr.length === 0) {
            capArr.push(...wordArr)
        } else {
            capArr.push(" ");
            capArr.push(...wordArr);
        }
    })

    return capArr.join('');
}
