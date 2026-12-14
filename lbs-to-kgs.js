// 12/08/2026 - Pounds to Kilograms
//
// Given a weight in pounds as a number, return the string "(lbs) pounds equals (kgs) kilograms.".
//
//     Replace "(lbs)" with the input number.
//     Replace "(kgs)" with the input converted to kilograms, rounded to two decimals and always include two decimal places in the value.
//     1 pound equals 0.453592 kilograms.
//     If the input is 1, use "pound" instead of "pounds".
//     If the converted value is 1, use "kilogram" instead of "kilograms".

// My solution:
// Refactored to account for bug such as when given 2 pounds, the converted value is 0.907184. Math.round(kgs) gives 1, and your decimal
// logic gives 91, so the two pieces produce 1.91 instead of 0.91.
function convertToKgs(lbs) {
    const oneLbInKg = 0.453592;
    let kgs = lbs * oneLbInKg;
    const checkDecimal = kgs.toString();

    let decimalDigitsArr = [];
    if (checkDecimal.includes(".")) {
        let numArr = checkDecimal.split('');
        let indexOfDecimal = numArr.indexOf(".");
        numArr = numArr.slice(indexOfDecimal + 1, numArr.length);

        if (numArr[2] >= 5) {
            decimalDigitsArr.push(Number(numArr[1]) + 1);
        } else if (numArr[2] < 5) {
            decimalDigitsArr.push(Number(numArr[1]));
        }

        if (decimalDigitsArr[0] === 10) {
            decimalDigitsArr.unshift(Number(numArr[0]) + 1);
        } else {
            decimalDigitsArr.unshift(Number(numArr[0]));
        }
    }

    if (decimalDigitsArr.includes(10)) {
        decimalDigitsArr = decimalDigitsArr.map(ele => ele === 10 ? 0 : ele);
    }

    if (decimalDigitsArr[0] === 0 && decimalDigitsArr[1] === 0) {
        kgs = Math.round(kgs);
    } else {
        kgs = Math.trunc(kgs);
    }

    let pounds;
    let kilograms;
    lbs === 1 ? pounds = "pound" : pounds = "pounds";
    lbs === 0 ? kgs = "0.00" : kgs = kgs + "." + decimalDigitsArr.join('');
    kgs === "1.00" ? kilograms = "kilogram" : kilograms = "kilograms";

    return `${lbs} ${pounds} equals ${kgs} ${kilograms}.`;
}

// AI Solution:
// toFixed(2) replaces the manual rounding by returning 2 decimal places.
function convertToKgs(lbs) {
    const kilogramsPerPound = 0.453592;
    const kgs = (lbs * kilogramsPerPound).toFixed(2);

    const poundLabel = lbs === 1 ? 'pound' : 'pounds';
    const kilogramLabel = kgs === '1.00' ? 'kilogram' : 'kilograms';

    return `${lbs} ${poundLabel} equals ${kgs} ${kilogramLabel}.`;
}
