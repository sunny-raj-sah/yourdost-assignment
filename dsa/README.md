# DSA Problem: Second Largest Unique Number

## Problem Statement

Given an array of integers, return the second largest unique number in the array.  
If such a number does not exist (i.e., there is only one unique number or none), return -1.

## Approach

- Use a `set` in C++ to automatically sort and keep unique elements.
- The largest element will be at the end; the second largest is before it.
- If the set has fewer than two elements, return -1.
- This approach provides \(O(n \log n)\) time complexity due to sorting in `set`.
- Space complexity is \(O(n)\) for storing unique elements.

## Code Explanation

- Insert all numbers into a set, removing duplicates and sorting automatically.
- Use reverse iterator on the set to access the largest and second largest numbers easily.
- Return the second largest or -1 if it doesn't exist.

## Sample Input / Output

| Input                 | Output |
| --------------------- | ------ |
| [3, 5, 2, 5, 6, 6, 1] | 5      |
| [7, 7, 7]             | -1     |

## How to Run

1. Save the code in a file named `second_largest.cpp`
2. Compile with a C++ compiler:
   g++ -o second_largest second_largest.cpp
3. Run the executable:
   ./second_largest

You will see outputs corresponding to the sample inputs above.

---

This solution meets the assignment requirements: clean, readable C++ code; better than \(O(n^2)\) time complexity; and explicit sample inputs/outputs and approach explanation.
