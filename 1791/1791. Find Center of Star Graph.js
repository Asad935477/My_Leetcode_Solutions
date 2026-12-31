/**
 * @param {number[][]} edges
 * @return {number}
 */

var findCenter = function(edges) {
    const [a, b] = edges[0];
    return (a === edges[1][0] || a === edges[1][1]) ? a : b;
};