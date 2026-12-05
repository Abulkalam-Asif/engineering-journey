// Problem 3: Maximum sum of k consecutive elements  (pattern: sliding window)
// Given an array of numbers and a window size k, return the largest sum of any
// k consecutive elements. Assume 1 <= k <= nums.length.
// Example: nums = [2, 1, 5, 1, 3, 2], k = 3  ->  9   (5 + 1 + 3)
// Aim: O(n). Do not add up k numbers again for every window; slide the window
// by adding the new element and removing the one that left.

function maxSumWindow(nums, k) {
  let i = 0,
    max = 0;
  while (i < k) {
    max += nums[i];
    i++;
  }
  i = 0;
  let currWindowSum = max;
  while (i + k < nums.length) {
    let nextSum = currWindowSum - nums[i] + nums[i + k];
    if (nextSum > max) {
      max = nextSum;
    }
    currWindowSum = nextSum;
    i++;
  }

  return max;
}

// function maxSumWindow(nums, k) {
//   let pointer = 0,
//     max = -Infinity,
//     ref = 0,
//     sum = 0;
//   while (pointer < nums.length) {
//     sum += nums[pointer];
//     pointer++;
//     if (pointer - ref === k) {
//       ref++;
//       pointer = ref;
//       if (sum > max) {
//         max = sum;
//       }
//       sum = 0;
//     }
//   }

//   return max;
// }

// ---- tests (do not edit) ----
const tests = [
  { nums: [2, 1, 5, 1, 3, 2], k: 3, want: 9 },
  { nums: [2, 3, 4, 1, 5], k: 2, want: 7 },
  { nums: [5], k: 1, want: 5 },
  { nums: [-1, -2, -3, -4], k: 2, want: -3 },
  { nums: [1, 4, 2, 10, 23, 3, 1, 0, 20], k: 4, want: 39 },
  { nums: [4, 2, 1], k: 3, want: 7 },
];
for (const t of tests) {
  const got = maxSumWindow(t.nums, t.k);
  console.log(
    got === t.want ? "PASS" : "FAIL",
    JSON.stringify(t.nums),
    "k =",
    t.k,
    "->",
    got,
  );
}
