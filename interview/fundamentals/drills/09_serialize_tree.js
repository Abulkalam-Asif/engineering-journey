// Problem 3: Serialize and Deserialize a binary tree  (pattern: queue / BFS, same builder as Q4)
// From the colleague's "Coding Hard Questions" (Q3).
// The function receives the tree as a LEVEL-ORDER array (null = no node, children of a null are not written,
// exactly like Q4). It must encode the tree to a STRING, decode the string back into a tree, and return the
// level-order array of the rebuilt tree. Up to 10,000 elements; values are integers; the tree can be empty.
// Examples: [1,2,3,null,null,4,5] -> [1,2,3,null,null,4,5]
//           [1,null,2,3]          -> [1,null,2,3]
//           []                    -> []
// (The tests use arrays with no trailing nulls, like the examples, so the output equals the input.)
//
// Safe first version (2 lines, passes the tests): the array is already level order, so
//   const s = root.join(",");   // null becomes the empty text, e.g. "1,,2,3"
//   return s === "" ? [] : s.split(",").map((x) => (x === "" ? null : Number(x)));
// Full version (what the problem really asks): four small pieces, all queue loops.
//   1. build the tree from the array         (Q4's builder)
//   2. serialize the tree to a string        (queue: write val, push children, "null" for a missing child, join ",")
//   3. deserialize the string to a tree      (split, make nodes, Q4's builder again)
//   4. walk the tree back to an array        (queue: push val or null; cut the trailing nulls)

// One queue loop gives each node its two children. It is used twice: array -> tree, and string -> tree.
function serializeDeserialize(root) {
  const s = root.join(","); // serialize: [1,null,2,3] -> "1,,2,3"
  return s === "" ? [] : s.split(",").map((x) => (x === "" ? null : Number(x))); // deserialize
}

// ---- tests (do not edit) ----
// Helpers used only to make the test data.
function build(arr) {
  if (arr.length === 0) return null;
  const nodes = arr.map((v) =>
    v === null ? null : { val: v, left: null, right: null },
  );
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
  return nodes[0];
}
function toArray(root) {
  if (!root) return [];
  const out = [];
  const queue = [root];
  for (let head = 0; head < queue.length; head++) {
    const cur = queue[head];
    if (cur === null) {
      out.push(null);
      continue;
    }
    out.push(cur.val);
    queue.push(cur.left);
    queue.push(cur.right);
  }
  while (out.length > 0 && out[out.length - 1] === null) out.pop();
  return out;
}

// Small cases (written by hand, all in the clean form with no trailing null).
const small = [
  [1, 2, 3, null, null, 4, 5],
  [1, null, 2, 3],
  [],
  [1],
  [0],
  [-5],
  [-10, 9, 20, null, null, 15, 7],
  [1, 2, null, 3, null, 4],
  [-1, -2, -3],
  [5, 4, 7, 3, null, 2, null, -1, null, 9],
  [1000000, -1000000, 123456],
  [1, null, 2, null, 3, null, 4],
  [0, 0, 0, 0, 0],
];

// Large cases: fixed seed, so every run is the same.
let seed = 31337;
function rand() {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return Math.floor(seed / 65536); // high bits only: the low bits of this generator just alternate
}
const val = () => (rand() % 2001) - 1000;
const full = Array.from({ length: 10000 }, val);
const rightChain = [];
for (let i = 0; i < 5000; i++) {
  rightChain.push(val());
  if (i < 4999) rightChain.push(null);
}
// random shape: attach each new node to a random free slot (about 5,000 nodes, many nulls in the array)
const randomTree = (() => {
  const all = [{ val: val(), left: null, right: null }];
  while (all.length < 5000) {
    const p = all[rand() % all.length];
    const side = rand() % 2 === 0 ? "left" : "right";
    if (p[side] === null) {
      const n = { val: val(), left: null, right: null };
      p[side] = n;
      all.push(n);
    }
  }
  return all[0];
})();
const large = [
  { label: "10,000 values in a full tree", arr: full },
  { label: "right chain of 5,000 nodes", arr: rightChain },
  { label: "random shape, 5,000 nodes", arr: toArray(randomTree) },
];

function same(a, b) {
  if (!Array.isArray(a) || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}
// sanity check of the test data itself: the clean form must survive build -> toArray
for (const arr of [...small, ...large.map((x) => x.arr)]) {
  if (!same(toArray(build(arr)), arr))
    throw new Error("bad test data: " + JSON.stringify(arr).slice(0, 60));
}

for (const x of [...small.map((arr) => ({ arr })), ...large]) {
  const start = Date.now();
  let got;
  try {
    got = serializeDeserialize(x.arr.slice());
  } catch (e) {
    got = "ERROR " + e.message;
  }
  const ms = Date.now() - start;
  const name = x.label || JSON.stringify(x.arr);
  const ok = same(got, x.arr);
  console.log(
    ok ? "PASS" : "FAIL",
    name,
    ok ? "" : "-> " + JSON.stringify(got).slice(0, 60),
    ms > 500 ? "SLOW " + ms + " ms" : x.label ? ms + " ms" : "",
  );
}
