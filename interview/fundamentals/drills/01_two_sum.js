// Problem 1: Two Sum  (pattern: hash map)
// Given an array of numbers and a target, return the positions (indices) of the
// two numbers that add up to the target. Exactly one answer exists, and you
// may not use the same element twice.
// Example: nums = [2, 7, 11, 15], target = 9  ->  [0, 1]
// Aim: one pass over the array, O(n).

function twoSum(nums, target) {
  console.log("______________", ...nums, "_______", target);
  
  // TODO: write your solution here
  const myMap = new Map();
  for (let i = 0; i < nums.length; i++) {
    console.log(myMap);
    if (myMap.has(target - nums[i])) {
      return [myMap.get(target - nums[i]), i];
    } else {
      myMap.set(nums[i], i);
    }
  }
  return [];
}

// ---- tests (do not edit) ----
const tests = [
  { nums: [2, 7, 11, 15], target: 9, want: [0, 1] },
  { nums: [3, 2, 4], target: 6, want: [1, 2] },
  { nums: [3, 3], target: 6, want: [0, 1] },
  { nums: [-1, -2, -3, -4, -5], target: -8, want: [2, 4] },
];
for (const t of tests) {
  const got = [...twoSum(t.nums, t.target)].sort((a, b) => a - b);
  console.log(
    JSON.stringify(got) === JSON.stringify(t.want) ? "PASS" : "FAIL",
    JSON.stringify(t.nums),
    t.target,
    "->",
    JSON.stringify(got),
  );
}
