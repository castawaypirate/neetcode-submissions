class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let hashset = {}
        for(let num of nums) {
            if(hashset[num]) {
                hashset[num] += 1;
                return true;
            } else {
                hashset[num] = 1;
            }
        }
        return false;
    }
}
