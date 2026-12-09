class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        for (let i=0;i<nums.length;i++) {
            for (let j=0;j<nums.length;j++) {
                if (j!==i) {
                    if (nums[i] + nums[j] === target) {
                        return [i, j].sort((i, j) => i-j);
                    }
                }
            }
        }
        return [];
    }
}
