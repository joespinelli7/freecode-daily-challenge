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

    let pounds;
    lbs === 1 ? pounds = "pound" : pounds = "pounds";

    let kilograms;
    kgs ? kgs = Math.round(kgs).toString() + "." + decimalDigitsArr.join('') : kgs = "0.00";
    kgs === "1.00" ? kilograms = "kilogram" : kilograms = "kilograms";

    return `${lbs} ${pounds} equals ${kgs} ${kilograms}.`;
}
