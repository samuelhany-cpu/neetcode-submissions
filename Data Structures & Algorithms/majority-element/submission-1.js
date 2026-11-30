class Solution {
    majorityElement(nums) {
        const frequency = {};

        for (let i = 0; i < nums.length; i++) {
            if (frequency[nums[i]]) {
                frequency[nums[i]]++;
            } else {
                frequency[nums[i]] = 1;
            }
            if (frequency[nums[i]] > Math.floor(nums.length / 2)) {
                return nums[i];
        }
        }
    }
}
