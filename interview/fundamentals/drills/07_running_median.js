// Problem 1: Running Median of a stream  (pattern: two heaps)
// From the colleague's "Coding Hard Questions" (Q1).
// stream is an array of integers (negative, zero or positive), up to 10,000 of them.
// Return an array: element i is the median of stream[0..i].
// Even count: the median is the average of the two middle values.
// Examples: [2,1,5,7,2,0,5] -> [2, 1.5, 2, 3.5, 2, 2, 2]
//           [10,20,30]      -> [10, 15, 20]
//           []              -> []
//
// Idea: keep the numbers split into two halves.
//   lower half = the smaller numbers, we need its LARGEST   -> max-heap (push -x into a MinHeap)
//   upper half = the bigger numbers,  we need its SMALLEST  -> min-heap
// Keep the sizes equal, or lower is exactly one bigger. Then the median is
//   lower's top (odd count)  or  the average of both tops (even count).
// Safe first version: insert each number into a sorted array and read the middle.

// paste your MinHeap here (plain numbers, so no [0] change is needed)

// add inside class MinHeap, next to size():
class MinHeap {
  constructor() {
    this.h = [];
  }

  size() {
    return this.h.length;
  }

  peek() {
    return this.h[0];
  }

  push(x) {
    const h = this.h;
    h.push(x);
    let i = h.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (h[i] >= h[p]) break;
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
        if (l < h.length && h[l] < h[s]) s = l;
        if (r < h.length && h[r] < h[s]) s = r;
        if (s === i) break;
        [h[s], h[i]] = [h[i], h[s]];
        i = s;
      }
    }
    return top;
  }
}


function runningMedian(stream) {

	const lower = new MinHeap();
	const upper = new MinHeap();
	const res = [];

	for (const x of stream) {
		if (lower.size() === 0 || x <= -lower.peek()) {
			lower.push(-x);
		} else {
			upper.push(x);
		}

		if (lower.size() > upper.size() + 1) {
			upper.push(-lower.pop());
		} else if (upper.size() > lower.size()) {
			lower.push(-upper.pop());
		}


		if (lower.size() > upper.size()) {
			res.push(-lower.peek());
		} else {
			res.push((-lower.peek() + upper.peek()) / 2);
		}
	}

	return res;
}

// ---- tests (do not edit) ----
// Small cases: the expected answer is written by hand.
const small = [
  { stream: [2, 1, 5, 7, 2, 0, 5], want: [2, 1.5, 2, 3.5, 2, 2, 2] },
  { stream: [10, 20, 30], want: [10, 15, 20] },
  { stream: [], want: [] },
  { stream: [5], want: [5] },
  { stream: [1, 2], want: [1, 1.5] },
  { stream: [3, -3], want: [3, 0] },
  { stream: [-1, -2, -3], want: [-1, -1.5, -2] },
  { stream: [0, 0, 0, 0], want: [0, 0, 0, 0] },
  { stream: [1, 2, 3, 4, 5, 6], want: [1, 1.5, 2, 2.5, 3, 3.5] },
  { stream: [6, 5, 4, 3, 2, 1], want: [6, 5.5, 5, 4.5, 4, 3.5] },
  { stream: [-5, 5, -5, 5], want: [-5, 0, -5, 0] },
  { stream: [1000000, -1000000], want: [1000000, 0] },
];

// Large cases: fixed seed, so every run is the same.
// The expected answer is built here with a sorted array (binary search + splice), outside the timer.
let seed = 777;
function rand() {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed;
}
function reference(stream) {
  const sorted = [];
  const out = [];
  for (const x of stream) {
    let lo = 0,
      hi = sorted.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    sorted.splice(lo, 0, x);
    const n = sorted.length;
    out.push(
      n % 2 === 1
        ? sorted[(n - 1) / 2]
        : (sorted[n / 2 - 1] + sorted[n / 2]) / 2,
    );
  }
  return out;
}
const N = 10000;
const large = [
  {
    label: "10,000 random numbers",
    stream: Array.from({ length: N }, () => (rand() % 2000001) - 1000000),
  },
  {
    label: "10,000 ascending",
    stream: Array.from({ length: N }, (_, i) => i - 5000),
  },
  {
    label: "10,000 descending",
    stream: Array.from({ length: N }, (_, i) => 5000 - i),
  },
  { label: "10,000 equal numbers", stream: new Array(N).fill(7) },
  {
    label: "10,000 numbers from a tiny range (-2..2)",
    stream: Array.from({ length: N }, () => (rand() % 5) - 2),
  },
];
for (const x of large) x.want = reference(x.stream);

function same(a, b) {
  if (!Array.isArray(a) || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

for (const x of [...small, ...large]) {
  const start = Date.now();
  const got = runningMedian(x.stream);
  const ms = Date.now() - start;
  const name = x.label || JSON.stringify(x.stream);
  console.log(
    same(got, x.want) ? "PASS" : "FAIL",
    name,
    x.label ? "" : "->  " + JSON.stringify(got),
    ms > 500 ? "SLOW " + ms + " ms" : x.label ? ms + " ms" : "",
  );
}
