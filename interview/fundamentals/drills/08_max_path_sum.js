// Problem 4: Binary Tree Maximum Path Sum  (pattern: recursion + one global best)
// From the colleague's "Coding Hard Questions" (Q4).
// root is a binary tree given as a LEVEL-ORDER array, where null means "no node here".
// A path goes along parent-child links, has at least one node, and need not pass the root.
// Return the largest possible sum of the node values on a path.
// Examples: [1,2,3]                  -> 6    (2 -> 1 -> 3)
//           [-10,9,20,null,null,15,7] -> 42   (15 -> 20 -> 7)
//           [2,-1]                   -> 2    (just the node 2)
//
// How the array becomes a tree (LeetCode style): go through the array with a queue.
// The first value is the root. For each node taken from the queue, the next TWO values
// are its left and right child (null = no child). Children of a null are NOT written.
// So [1,null,2,3] is: 1 has no left child, right child 2, and 2 has left child 3.
// (Heap indexing 2i+1 / 2i+2 does NOT work here.)
//
// Idea for the sum: gain(node) = the best path that starts at node and goes DOWN one side.
//   gain(node) = node.val + max(0, gain(left), gain(right))     (ignore a negative side)
//   best path through node as the top = node.val + max(0, gain(left)) + max(0, gain(right))
// Keep the best of that over all nodes in one outer variable. Return it at the end.

function maxPathSum(root) {
  // 1. Build the tree from the level-order array, using a queue.
  const nodes = root.map((v) =>
    v === null ? null : { val: v, left: null, right: null },
  );
  let next = 1; // index of the next value to hand out as a child
  const queue = [nodes[0]];
  for (let head = 0; head < queue.length; head++) {
    const cur = queue[head];
    if (next < nodes.length) {
      cur.left = nodes[next++];
      if (cur.left) queue.push(cur.left); // a null child is not queued
    }
    if (next < nodes.length) {
      cur.right = nodes[next++];
      if (cur.right) queue.push(cur.right);
    }
  }

  // 2. Recursion: gain = best path that starts here and goes down one side.
  let best = -Infinity; // not 0: every value may be negative
  function gain(node) {
    if (!node) return 0;
    const l = Math.max(0, gain(node.left)); // ignore a negative side
    const r = Math.max(0, gain(node.right));
    best = Math.max(best, node.val + l + r); // this node as the top of the path
    return node.val + Math.max(l, r); // going up, only one side can continue
  }
  gain(nodes[0]);
  return best;
}

// ---- tests (do not edit) ----
// Small cases: the expected answer is written by hand.
const small = [
  { root: [1, 2, 3], want: 6 },
  { root: [-10, 9, 20, null, null, 15, 7], want: 42 },
  { root: [2, -1], want: 2 },
  { root: [-3], want: -3 },
  { root: [5], want: 5 },
  { root: [-2, -1], want: -1 },
  { root: [-1, -2, -3], want: -1 },
  { root: [1, -2, 3], want: 4 },
  { root: [1, 2, null, 3, null, 4], want: 10 },
  { root: [1, null, 2, 3], want: 6 },
  { root: [-1, null, 9, -6, 3, null, null, null, -2], want: 12 },
  { root: [9, 6, -3, null, null, -6, 2, null, null, 2, null, -6, -6, -6], want: 16 },
];

// Large cases: fixed seed, so every run is the same.
// The expected answer is computed here with a plain recursive reference, outside the timer.
let seed = 4242;
function rand() {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed;
}
function reference(arr) {
  if (arr.length === 0) return null;
  const nodes = arr.map((v) => (v === null ? null : { val: v, left: null, right: null }));
  let next = 1;
  const queue = [nodes[0]];
  for (let head = 0; head < queue.length && next < nodes.length; head++) {
    const cur = queue[head];
    cur.left = nodes[next++] || null;
    if (cur.left) queue.push(cur.left);
    if (next < nodes.length) {
      cur.right = nodes[next++] || null;
      if (cur.right) queue.push(cur.right);
    }
  }
  let best = -Infinity;
  function gain(n) {
    if (!n) return 0;
    const l = Math.max(0, gain(n.left));
    const r = Math.max(0, gain(n.right));
    best = Math.max(best, n.val + l + r);
    return n.val + Math.max(l, r);
  }
  gain(nodes[0]);
  return best;
}
const full = Array.from({ length: 10000 }, () => (rand() % 2001) - 1000);
const chain = [];
for (let i = 0; i < 5000; i++) {
  chain.push((rand() % 16) - 5);
  if (i < 4999) chain.push(null);
}
const large = [
  { label: "10,000 random values in a full tree", root: full },
  { label: "right chain of 5,000 nodes", root: chain },
  { label: "all -7, 10,000 nodes", root: new Array(10000).fill(-7) },
  { label: "all 3, 10,000 nodes", root: new Array(10000).fill(3) },
];
for (const x of large) x.want = reference(x.root);

for (const x of [...small, ...large]) {
  const start = Date.now();
  let got;
  try {
    got = maxPathSum(x.root);
  } catch (e) {
    got = "ERROR " + e.message;
  }
  const ms = Date.now() - start;
  const name = x.label || JSON.stringify(x.root);
  console.log(
    got === x.want ? "PASS" : "FAIL",
    name,
    x.label ? "" : "->  " + JSON.stringify(got),
    ms > 500 ? "SLOW " + ms + " ms" : x.label ? ms + " ms" : "",
  );
}
