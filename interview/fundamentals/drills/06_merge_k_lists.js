// Problem 6: Merge k Sorted Lists  (pattern: min-heap)
// From the colleague's "Coding Hard Questions" (Q6).
// Given k sorted arrays (non-decreasing), merge them into one sorted array.
// Total elements across all lists: up to 10^6. k can be up to 10^4.
// Examples: [[1,4,5],[1,3,4],[2,6]] -> [1,1,2,3,4,4,5,6]
//           []                      -> []
//           [[]]                    -> []
//
// Two goals:
//   1. Safe version first: lists.flat().sort((a, b) => a - b)   (correct, ignores that lists are sorted)
//   2. Heap version: keep one "front" element of each list in a min-heap,
//      pop the smallest, push the next element from the same list. O(N log k).

class MinHeap {
  constructor() {
    this.h = [];
  }

  size() {
    return this.h.length;
  }

  push(x) {
    const h = this.h;
    h.push(x);
    let i = h.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (h[i][0] >= h[p][0]) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
  }

  pop() {
    const h = this.h;
    const top = h[0];
    let last = h.pop();
    if (h.length > 0) {
      h[0] = last;
      let i = 0;
      while (true) {
        let l = 2 * i + 1,
          r = 2 * i + 2,
          s = i;
        if (l < h.length && h[l][0] < h[s][0]) s = l;
        if (r < h.length && h[r][0] < h[s][0]) s = r;
        if (s === i) break;
        [h[s], h[i]] = [h[i], h[s]];
        i = s;
      }
    }
    return top;
  }
}

function mergeKLists(lists) {
  const heap = new MinHeap();
  const result = [];
  lists.forEach((list, index) => {
    if (list.length > 0) {
      heap.push([list[0], index, 0]);
    }
  });
  while (heap.size() > 0) {
    const [v, k, p] = heap.pop();
    result.push(v);
    if (p + 1 < lists[k].length) {
      heap.push([lists[k][p + 1], k, p + 1]);
    }
  }
  return result;
}

// ---- tests (do not edit) ----
// Small cases: the expected answer is written by hand.
const small = [
  {
    lists: [
      [1, 4, 5],
      [1, 3, 4],
      [2, 6],
    ],
    want: [1, 1, 2, 3, 4, 4, 5, 6],
  },
  { lists: [], want: [] },
  { lists: [[]], want: [] },
  { lists: [[], [], []], want: [] },
  { lists: [[5]], want: [5] },
  { lists: [[1, 2, 3]], want: [1, 2, 3] },
  { lists: [[], [2], []], want: [2] },
  {
    lists: [
      [-5, -1, 0],
      [-3, 2],
      [-10, 7],
    ],
    want: [-10, -5, -3, -1, 0, 2, 7],
  },
  {
    lists: [
      [2, 2, 2],
      [2, 2],
    ],
    want: [2, 2, 2, 2, 2],
  },
  {
    lists: [
      [10, 20],
      [1, 2],
      [5, 6],
    ],
    want: [1, 2, 5, 6, 10, 20],
  },
  { lists: [[1, 100], [2, 3, 4, 5, 6], [7]], want: [1, 2, 3, 4, 5, 6, 7, 100] },
];

// Large cases: built from a fixed random seed, so every run is the same.
// The expected answer is computed here with a plain sort, outside the timer.
let seed = 12345;
function rand() {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed;
}
function makeLists(k, perList) {
  return Array.from({ length: k }, () =>
    Array.from({ length: perList }, () => (rand() % 2000001) - 1000000).sort(
      (a, b) => a - b,
    ),
  );
}
const large = [
  {
    label: "10,000 lists x 100 numbers (10^6 total)",
    lists: makeLists(10000, 100),
  },
  { label: "2 lists x 500,000 numbers", lists: makeLists(2, 500000) },
  { label: "one list of 1,000,000 numbers", lists: makeLists(1, 1000000) },
  {
    label: "10,000 lists, most of them empty",
    lists: Array.from({ length: 10000 }, (_, i) =>
      i % 100 === 0 ? makeLists(1, 50)[0] : [],
    ),
  },
];
for (const x of large) x.want = x.lists.flat().sort((a, b) => a - b);

function same(a, b) {
  if (!Array.isArray(a) || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

for (const x of [...small, ...large]) {
  const start = Date.now();
  const got = mergeKLists(x.lists);
  const ms = Date.now() - start;
  const name = x.label || JSON.stringify(x.lists);
  console.log(
    same(got, x.want) ? "PASS" : "FAIL",
    name,
    x.label ? "" : "->  " + JSON.stringify(got),
    ms > 1000 ? "SLOW " + ms + " ms" : x.label ? ms + " ms" : "",
  );
}
