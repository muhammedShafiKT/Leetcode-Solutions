/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
    let seen = new Map()
    for(let num of nums){
        if(seen.has(num)){
            return true
        }
        seen.set(num,true)
    }
    return false
};