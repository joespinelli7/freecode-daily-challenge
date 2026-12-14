// 12/09/2026 - Pounds to Kilograms
//
// Given an array of elements, return the element that appears most frequently.
//
//     There will always be a single most frequent element.
//
// My solution:
// Chose Map() over creating object for tracking each element because Map preserves the explicit data type of its keys (Strict Type Preservation)
// whereas plain Object converts keys into strings (Implicit String Coercion).

// My solution:
function mostFrequent(arr) {
    const eleCounterMap = new Map();

    arr.forEach(ele => {
        if (eleCounterMap.has(ele)) {
            let eleCount = eleCounterMap.get(ele);
            eleCounterMap.set(ele, ++eleCount)
        } else {
            eleCounterMap.set(ele, 1)
        }
    })

    let highestCount = 0;
    let mostFrequentEle;
    eleCounterMap.forEach((value, key) => {
        if (value > highestCount) {
            highestCount = value;
            mostFrequentEle = key;
        }
    })

    return mostFrequentEle;
}
