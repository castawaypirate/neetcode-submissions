class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let sorted = nums.sort();
        for (let i=0;i<sorted.length-1;i++) {
            if (sorted[i] === sorted[i+1]) {
                return true;
            }
        }
        return false;
    }
}
