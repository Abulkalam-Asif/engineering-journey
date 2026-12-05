// Problem 4: Valid Parentheses  (pattern: stack)
// The string contains only the characters ( ) [ ] { }.
// Return true if every opening bracket is closed by the same type of bracket,
// and the brackets are closed in the correct order.
// Examples: "()[]{}" -> true    "(]" -> false    "([)]" -> false    "{[]}" -> true
// Aim: one pass, O(n).

function isMatchingBracket(c1, c2) {
	if (c1 === "[" && c2 === "]" || c1 === "{" && c2 === "}" || c1 === "(" && c2 === ")") {
		return true;
	}
	return false;
}

function isValid(s) {
	let stack = [];
	for(let i = 0; i < s.length; i++) {
		if (i === 0) {
			stack.push(s[i]);
			continue;
		}

		let top = stack[stack.length - 1];
		if(isMatchingBracket(top, s[i])) {
			stack.pop();
		} else {
			stack.push(s[i]);
		}
	}
	
	return (stack.length === 0);
}

// ---- tests (do not edit) ----
const tests = [
  { s: "()", want: true },
  { s: "()[]{}", want: true },
  { s: "(]", want: false },
  { s: "([)]", want: false },
  { s: "{[]}", want: true },
  { s: "", want: true },
  { s: "(", want: false },
  { s: ")", want: false },
  { s: "((", want: false },
  { s: "))", want: false },
  { s: "([]", want: false },
];
for (const t of tests) {
  const got = isValid(t.s);
  console.log(got === t.want ? "PASS" : "FAIL", JSON.stringify(t.s), "->", got);
}
