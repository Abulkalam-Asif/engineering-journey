# JavaScript toolkit for coding assessments

Written 2026-12-04 for the 2026-12-05 assessment. Only what problem solving needs, plus the places where JavaScript is missing something that C++ or Java has.

## Can everything be solved in JS?
Yes, almost all of it. Three real gaps, and a fix for each:

| Gap | What C++ has | JS fix |
|---|---|---|
| No heap / priority queue | `priority_queue` | Write a small `MinHeap` class (below). Only needed for "top K" and shortest-path problems. |
| No sorted map or set | `map`, `set` | Sort the keys when you need order: `[...m.keys()].sort((a, b) => a - b)` |
| Numbers above 2^53 lose precision | `long long` | `BigInt` (`123n`). Rare in fresh-grad tests. |

## Input: two shapes (ask which one the test uses)
```js
// Shape 1: the platform gives a function and calls it. You only write this.
function twoSum(nums, target) { /* ... */ }

// Shape 2: input comes through stdin (HackerRank style).
const input = require('fs').readFileSync(0, 'utf8').trim().split('\n');
let line = 0;
const next = () => input[line++];
const n = parseInt(next());
const a = next().split(' ').map(Number);   // "3 1 2" -> [3, 1, 2]
console.log(a.length);                      // output
```

## The tools you will use
| Need | JS |
|---|---|
| Count / lookup | `const m = new Map(); m.set(k, (m.get(k) || 0) + 1); m.has(k); m.get(k)` |
| Unique / seen | `const s = new Set(); s.add(x); s.has(x); s.delete(x); s.size` |
| Stack | array: `st.push(x); st.pop(); st[st.length - 1]` (top) |
| Queue | array plus an index: `q.push(x); q[head++]` (do **not** use `shift()` in loops, it is O(n)) |
| 2D grid | `Array.from({ length: n }, () => new Array(m).fill(0))` |
| Sort numbers | `a.sort((x, y) => x - y)` |
| Sort by field | `a.sort((p, q) => p.age - q.age)` |
| Sum / max | `a.reduce((s, x) => s + x, 0)`, `Math.max(...a)` |
| String to chars and back | `s.split('')`, `chars.join('')`, `s.split('').reverse().join('')` |
| Char to number | `c.charCodeAt(0) - 97` ('a' is 0), `Number('7')`, `parseInt('12')` |
| Integer division | `Math.floor(a / b)` (use `Math.trunc` if negatives are possible) |
| Copy an array | `[...a]` or `a.slice()` |
| Infinity | `Infinity`, `-Infinity`, `Number.MAX_SAFE_INTEGER` |

## A minimal min-heap (learn it once, it is 25 lines)
```js
class MinHeap {
  constructor() { this.h = []; }
  size() { return this.h.length; }
  push(x) {
    const h = this.h; h.push(x);
    let i = h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;                 // parent index
      if (h[p] <= h[i]) break;
      [h[p], h[i]] = [h[i], h[p]]; i = p;
    }
  }
  pop() {
    const h = this.h, top = h[0], last = h.pop();
    if (h.length > 0) {
      h[0] = last;
      let i = 0;
      while (true) {
        let l = 2 * i + 1, r = l + 1, s = i;
        if (l < h.length && h[l] < h[s]) s = l;
        if (r < h.length && h[r] < h[s]) s = r;
        if (s === i) break;
        [h[s], h[i]] = [h[i], h[s]]; i = s;
      }
    }
    return top;
  }
}
```

## Mistakes that cost points in JS
| Mistake | Why | Fix |
|---|---|---|
| `[10, 9, 2].sort()` gives `[10, 2, 9]` | Default sort compares as **strings** | always pass `(a, b) => a - b` |
| `if (map.get(x))` is false when the value is 0 | 0 is falsy | `if (map.has(x))` |
| `new Array(n).fill([])` | Every slot is the **same** array | `Array.from({ length: n }, () => [])` |
| Array or object as a Map key never matches | Keys compare by reference | use a string key: `` `${i},${j}` `` |
| `s[0] = 'x'` does nothing | Strings are immutable | build a new string or use an array of chars |
| `for (const i in a)` | `in` gives index **strings** | `for (const x of a)` or a normal `for` loop |
| `Math.max(...hugeArray)` crashes | Too many arguments (around 100k) | loop or `reduce` |
| `a == b` surprises | Type coercion | always `===` |
| `const b = a` then changing `b` changes `a` | Arrays are references | `const b = [...a]` |
| Forgot to `return` inside a helper or a callback | Arrow with braces needs `return` | `x => x * 2` has no braces, so returns by itself |
| Off by one in loops | `<` vs `<=` | check the first and the last element by hand |

## Run
```powershell
node interview/fundamentals/drills/01_two_sum.js
```
