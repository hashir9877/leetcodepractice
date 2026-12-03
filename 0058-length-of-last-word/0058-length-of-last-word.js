/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function(s) {
    let i = s.length - 1;
    let length = 0;

    // 1. Skip trailing spaces
    while (i >= 0 && s[i] === ' ') {
        i--;
    }

    // 2. Count characters of the last word
    while (i >= 0 && s[i] !== ' ') {
        length++;
        i--;
    }

    return length;
};