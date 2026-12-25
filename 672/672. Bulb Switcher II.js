/**
 * @param {number} n
 * @param {number} presses
 * @return {number}
 */

var flipLights = function(n, m) {
    if (m === 0 || n === 0) return 1;
    if (n === 1) return 2;
    if (n === 2) return m === 1 ? 3 : 4;
    if (m === 1) return 4;
    return m === 2 ? 7 : 8;
}