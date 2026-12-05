// Problem 2: Valid Palindrome  (pattern: two pointers)
// Return true if the string reads the same forwards and backwards, ignoring
// upper/lower case and ignoring every character that is not a letter or a digit.
// Example: "A man, a plan, a canal: Panama" -> true   ("race a car" -> false)
// Aim: two pointers (left from the start, right from the end), O(n) time,
// without building a second string.

function isLetterOrDigit(char) {
  let ascii = char.toLowerCase().charCodeAt(0);
  if ((ascii >= 97 && ascii <= 122) || (ascii >= 48 && ascii <= 57)) {
    return true;
  }
  return false;
}

function isPalindrome(s) {
  let start = 0,
    end = s.length - 1;

  while (start <= end) {
    if (!isLetterOrDigit(s[start])) {
      start++;
      continue;
    }
    if (!isLetterOrDigit(s[end])) {
      end--;
      continue;
    }
    if (s[start].toLowerCase() === s[end].toLowerCase()) {
      start++;
      end--;
    } else {
      return false;
    }
  }
  return true;
}

// ---- tests (do not edit) ----
const tests = [
  { s: "A man, a plan, a canal: Panama", want: true },
  { s: "race a car", want: false },
  { s: "", want: true },
  { s: " ", want: true },
  { s: "0P", want: false },
  { s: "ab_a", want: true },
  { s: "a.", want: true },
];
for (const t of tests) {
  const got = isPalindrome(t.s);
  console.log(got === t.want ? "PASS" : "FAIL", JSON.stringify(t.s), "->", got);
}
