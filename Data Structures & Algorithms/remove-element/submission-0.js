class Solution {
    removeElement(nums, val) {
        let k = 0;

        for (let i = 0; i < nums.length; i++) {
            if (nums[i] !== val) {

                // TODO 1: Move the valid element
                nums[k]=nums[i];
                // TODO 2: Increment k
                k++;
            }
        }

        return k;
    }
}