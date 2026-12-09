class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let map = new Map();
        map.set(nums[0], 0);
        for (let i=1;i<nums.length;i++) {
            if (map.has(target-nums[i])) {
                let j =  map.get(target-nums[i]);
                return [j, i];
            }
            map.set(nums[i], i)
        }
        return [];
    }

}
