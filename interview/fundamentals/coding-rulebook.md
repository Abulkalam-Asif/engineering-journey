# Coding rulebook

Created 2026-12-05 for the coding assessment. One short rule list per problem, in the form the user can recite before typing. Not the code itself: if you can say the rules, the code follows. Add each new problem after you solve it, in your own words.

How to use: read the rules, then write the solution in Notepad from a blank file. Check the rules only when stuck.

## Min-heap (needed by Q1 and Q6)
1. The array is a tree: children of `i` are `2i + 1` and `2i + 2`, the parent is `Math.floor((i - 1) / 2)`. A parent is never bigger than its children, so the smallest is `h[0]`.
2. **push:** add at the end, then float up: while `i > 0`, take the parent `p`; if `h[i] >= h[p]` stop; otherwise swap and set `i = p`.
3. **pop:** save `top = h[0]`; take `last = h.pop()`; if the array is not empty now, put `last` on `h[0]` and sink it; return `top`.
4. **sink:** `s = i` (**not** 0). If the left child exists and is smaller than `h[s]`, `s = l`. If the right child exists and is smaller than `h[s]`, `s = r`. If `s === i` stop; otherwise swap `h[s]` and `h[i]`, set `i = s`.
5. Always check `l < h.length` and `r < h.length` before reading a child.
6. Also write `size()` and `peek()` (`return this.h[0]`).
7. **Max-heap:** push `-x`; negate again on `peek()` and `pop()`.
8. **Heap of entries** like `[value, a, b]`: compare `[0]` in the three comparisons (push, left child, right child).

## Q1: running median (two heaps)
1. `lower` holds the smaller half, stored negated (a max-heap); `upper` holds the bigger half (a min-heap). All three uses of `lower` (push, peek, pop) use the minus sign.
2. **Place:** if `lower` is empty or `x <= -lower.peek()`, push `-x` into `lower`; otherwise push `x` into `upper`.
3. **Rebalance:** if `lower.size() > upper.size() + 1`, move `-lower.pop()` to `upper`. Else if `upper.size() > lower.size()`, move `-upper.pop()` to `lower`.
4. **Median:** if `lower` is bigger, it is `-lower.peek()`; otherwise it is `(-lower.peek() + upper.peek()) / 2`.

## Q5: minimum window substring (sliding window)
1. `need` is a Map of how many of each character of `t` is still required. `missing = t.length`.
2. Move `right` over `s`. If `need.get(c) > 0`, `missing--`. Then `need.set(c, (need.get(c) || 0) - 1)`. A negative count means extras.
3. While `missing === 0`: if the window `right - left + 1` is shorter than the best, save its length and start. Then give `s[left]` back: `need.set(s[left], need.get(s[left]) + 1)`; if that count is now `> 0`, `missing++`. Then `left++`.
4. Return `s.substring(bestStart, bestStart + bestLen)`, or `""` if no window was found (`bestLen` is still `Infinity`).
5. Write `for (const c of t)`, never `for (c of t)`.

## Q6: merge k sorted lists (min-heap of entries)
1. Safe first answer: `lists.flat().sort((a, b) => a - b)`.
2. Heap answer: entries are `[value, listIndex, position]`, compared by `[0]`.
3. Push `[list[0], index, 0]` for every non-empty list.
4. While the heap is not empty: pop `[v, k, p]`, add `v` to the result, and if `p + 1 < lists[k].length` push `[lists[k][p + 1], k, p + 1]`.
5. Why it works: the smallest remaining number is always the front of some list, and the heap holds exactly the fronts. Cost N log k.

## Q4: maximum path sum (tree from array + recursion)
1. You get an array.
2. `nodes = arr.map(...)`: a node `{ val: v, left: null, right: null }` for each value; a `null` stays `null`. This array holds every node.
3. `queue` starts with `nodes[0]`. It holds only real nodes, never `null`. Do not use `2i + 1` indexing: children of a null are not written in the array.
4. Loop over `queue` (until its length). Each node takes the next two entries of `nodes` as its left and right child, in that order. Push the non-nulls to the queue, left first.
5. `let best = -Infinity` (not 0: every value may be negative). Write `gain(node)`: if there is no node, return 0.
6. `l = max(0, gain(left))`, `r = max(0, gain(right))` (a negative side is ignored).
7. `best = max(best, val + l + r)`: all three added, the path with this node as its top. Compare with the old `best`, not with `val`.
8. Return `val + max(l, r)`: going upward, only one side can continue.
9. Outside: call `gain(nodes[0])`, then `return best`.

## Q3: serialize and deserialize (tree as a level-order array in, array out)
1. The input is already a level-order array, so the string can be written straight from it. Safe answer, 2 lines: `const s = root.join(",")` (`null` becomes empty text: `[1,null,2,3]` gives `"1,,2,3"`).
2. Decode: `s === "" ? [] : s.split(",").map(x => x === "" ? null : Number(x))`.
3. **Gotcha:** the empty array must return `[]`, because `"".split(",")` gives `[""]`, which would decode to `[null]`.
4. Full version, only if the problem demands a real tree: build the tree with the Q4 builder, BFS-serialize with `"null"` for a missing child, split and build again with the same builder, then walk the tree back to an array (cut trailing nulls). Longer and easier to get wrong; the 2-line version passed the practice tests (`drills/09_serialize_tree.js`).

## Q7: alien dictionary (draft: finish in your own words after solving)
- Nodes are all letters that appear in any word.
- For each adjacent pair of words, find the first position where they differ: `a` before `b` is an edge `a -> b`. If no letter differs and the first word is longer, return `""`.
- Count incoming edges per letter; start a queue with the letters that have 0; pop, append to the answer, lower the count of its neighbours, queue the ones that reach 0.
- If the answer is shorter than the number of letters, there is a cycle: return `""`.
