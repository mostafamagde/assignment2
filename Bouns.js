/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function (arr, k) {
    let missing = 0
    let num = 1
    let i = 0

    while (missing < k) {
        if (i < arr.length && arr[i] === num) {
            i++
        } else {
            missing++
            if (missing === k) {
                return num
            }
        }
        num++
    }
}

console.log(findKthPositive([2, 3, 4, 7, 11], 5))
console.log(findKthPositive([1, 2, 3, 4], 2))
