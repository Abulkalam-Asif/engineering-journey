// Problem 5: Minimum Window Substring  (pattern: sliding window + counts)
// From the colleague's "Coding Hard Questions" (Q5).
// Given strings s and t, return the shortest substring of s that contains every
// character of t, including duplicates. If no such window exists, return "".
// Length of s and t: 1 to 100,000. Characters are printable ASCII (case matters).
// Examples: s = "ADOBECODEBANC", t = "ABC" -> "BANC"
//           s = "a", t = "a"              -> "a"
//           s = "a", t = "aa"             -> ""
// Aim: O(n). Do not compare two whole maps on every step.

function minWindow(s, t) {
  const need = new Map();
  for (let c of t) {
    need.set(c, (need.get(c) || 0) + 1);
  }

  let left = 0,
    bestStart = 0,
    bestLen = Infinity,
    missing = t.length;

  for (let right = 0; right < s.length; right++) {
    if (need.get(s[right]) > 0) {
      --missing;
    }
    need.set(s[right], (need.get(s[right]) || 0) - 1);

    while (missing === 0) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestStart = left;
      }
      need.set(s[left], need.get(s[left]) + 1);
      if (need.get(s[left]) > 0) {
        missing++;
      }
      left++;
    }
  }
  return bestLen === Infinity
    ? ""
    : s.substring(bestStart, bestStart + bestLen);
}

// ---- tests (do not edit) ----
const tests = [
  { s: "ADOBECODEBANC", t: "ABC", want: "BANC" },
  { s: "a", t: "a", want: "a" },
  { s: "a", t: "aa", want: "" },
  { s: "ab", t: "b", want: "b" },
  { s: "aa", t: "aa", want: "aa" },
  { s: "aabdec", t: "abc", want: "abdec" },
  { s: "bba", t: "ab", want: "ba" },
  { s: "abc", t: "cba", want: "abc" },
  { s: "xyz", t: "a", want: "" },
  { s: "AaBb", t: "ab", want: "aBb" },
  { s: "abcabdebac", t: "cda", want: "cabd" },
  // large inputs: the label is printed instead of the 100,000-character string
  {
    label: "100k 'a' then 'b', t = 'ab'",
    s: "a".repeat(100000) + "b",
    t: "ab",
    want: "ab",
  },
  { label: "100k 'x', t = 'y'", s: "x".repeat(100000), t: "y", want: "" },
  {
    label: "100k 'a', t = 100 'a'",
    s: "a".repeat(100000),
    t: "a".repeat(100),
    want: "a".repeat(100),
  },
];
for (const x of tests) {
  const start = Date.now();
  const got = minWindow(x.s, x.t);
  const ms = Date.now() - start;
  const name = x.label || JSON.stringify(x.s) + " " + JSON.stringify(x.t);
  console.log(
    got === x.want ? "PASS" : "FAIL",
    name,
    "->",
    x.label ? "(" + got.length + " chars)" : JSON.stringify(got),
    ms > 200 ? "SLOW " + ms + " ms" : "",
  );
}
