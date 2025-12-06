function findMaxAverage(nums, k) {
  let sum = 0;
  let maxSum = -Infinity;

  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];

    if (i >= k - 1) {
      maxSum = Math.max(maxSum, sum);
      sum -= nums[i - (k - 1)];
    }
  }

  return maxSum / k;
};  

findMaxAverage([1,12,-5,-6,50,3], 4);