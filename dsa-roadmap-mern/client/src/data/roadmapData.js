export const tufRoadmapData = [
  {
    step: "Step 1",
    sectionId: "sec-arrays-pointers",
    sectionTitle: "Arrays, Pointers & Sliding Window",
    description: "Core array manipulation techniques, target sum searching, subarray optimizations, and window bounds.",
    topics: [
      {
        id: "pat-1",
        name: "1. Pattern: Two Pointers",
        problems: [
          { name: "Pair with Target Sum (easy)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/description/", link2: "", link3: "" },
          { name: "Rearrange 0 and 1", difficulty: "Easy", status: "completed", link1: "https://www.geeksforgeeks.org/problems/segregate-0s-and-1s5106/1", link2: "", link3: "" },
          { name: "Remove Duplicates (easy)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/", link2: "https://leetcode.com/problems/remove-duplicates-from-sorted-list/", link3: "https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/" },
          { name: "Squaring a Sorted Array (easy)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/squares-of-a-sorted-array/", link2: "", link3: "" },
          { name: "Triplet Sum to Zero (medium)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/3sum/", link2: "", link3: "" },
          { name: "Triplet Sum Close to Target (medium)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/3sum-closest/", link2: "", link3: "" },
          { name: "Triplets with Smaller Sum (medium)", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/count-triplets-with-sum-smaller-than-x5549/1", link2: "", link3: "" },
          { name: "Subarrays with Product Less than a Target (medium)", difficulty: "Medium", status: "todo", link1: "https://leetcode.com/problems/subarray-product-less-than-k/", link2: "", link3: "" },
          { name: "Dutch National Flag Problem (medium)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/sort-colors/description/", link2: "", link3: "" },
          { name: "Problem Challenge 1: Quadruple Sum to Target (medium)", difficulty: "Medium", status: "todo", link1: "https://leetcode.com/problems/4sum/", link2: "", link3: "" },
          { name: "Problem Challenge 2: Comparing Strings containing Backspaces (medium)", difficulty: "Medium", status: "todo", link1: "https://leetcode.com/problems/backspace-string-compare/", link2: "", link3: "" },
          { name: "Problem Challenge 3: Minimum Window Sort (medium)", difficulty: "Medium", status: "todo", link1: "https://leetcode.com/problems/shortest-unsorted-continuous-subarray/", link2: "https://www.ideserve.co.in/learn/minimum-length-subarray-sorting-which-results-in-sorted-array", link3: "" }
        ]
      },
      {
        id: "pat-2",
        name: "2. Pattern: Fast & Slow Pointers",
        problems: [
          { name: "LinkedList Cycle (easy)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/linked-list-cycle/", link2: "", link3: "" },
          { name: "Start of LinkedList Cycle (medium)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/linked-list-cycle-ii/", link2: "", link3: "" },
          { name: "Happy Number (medium)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/happy-number/", link2: "", link3: "" },
          { name: "FIND DUPLICATE NUMBER", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/find-the-duplicate-number/description/", link2: "", link3: "" },
          { name: "Middle of the LinkedList (easy)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/middle-of-the-linked-list/", link2: "", link3: "" },
          { name: "Problem Challenge 1: Palindrome LinkedList (medium)", difficulty: "Medium", status: "todo", link1: "https://leetcode.com/problems/palindrome-linked-list/", link2: "", link3: "" },
          { name: "Problem Challenge 2: Rearrange a LinkedList (medium)", difficulty: "Medium", status: "todo", link1: "https://leetcode.com/problems/reorder-list/", link2: "", link3: "" },
          { name: "Problem Challenge 3: Cycle in a Circular Array (hard)", difficulty: "Hard", status: "todo", link1: "https://leetcode.com/problems/circular-array-loop/", link2: "", link3: "" }
        ]
      },
      {
        id: "pat-3",
        name: "3. Pattern: Sliding Window",
        problems: [
          { name: "Maximum Sum Subarray of Size K (easy)", difficulty: "Easy", status: "completed", link1: "https://www.geeksforgeeks.org/problems/max-sum-subarray-of-size-k5313/1", link2: "", link3: "" },
          { name: "Smallest Subarray with a Given Sum (easy)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/minimum-size-subarray-sum/", link2: "", link3: "" },
          { name: "Longest Substring with K Distinct Characters (medium)", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/longest-k-unique-characters-substring0853/1", link2: "", link3: "" },
          { name: "Fruits into Baskets (medium)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/fruit-into-baskets/", link2: "", link3: "" },
          { name: "No-repeat Substring (hard)", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", link2: "", link3: "" },
          { name: "Longest Substring with Same Letters after Replacement (hard)", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/longest-repeating-character-replacement/", link2: "", link3: "" },
          { name: "Longest Subarray with Ones after Replacement (hard)", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/max-consecutive-ones-iii/", link2: "", link3: "" },
          { name: "Minimum Size Substring (HARD)", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/minimum-window-substring/description/?envType=study-plan-v2&envId=top-interview-150", link2: "", link3: "" },
          { name: "Problem Challenge 1: Permutation in a String (hard)", difficulty: "Hard", status: "todo", link1: "https://leetcode.com/problems/permutation-in-string/", link2: "", link3: "" },
          { name: "Problem Challenge 2: String Anagrams (hard)", difficulty: "Hard", status: "todo", link1: "https://leetcode.com/problems/find-all-anagrams-in-a-string/", link2: "", link3: "" },
          { name: "Problem Challenge 4: Words Concatenation (hard)", difficulty: "Hard", status: "todo", link1: "https://leetcode.com/problems/substring-with-concatenation-of-all-words/", link2: "", link3: "" }
        ]
      },
      {
        id: "pat-4",
        name: "4. Pattern: Kadane & Prefix Sum",
        problems: [
          { name: "Maximum Subarray Sum", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/maximum-subarray/?utm_source=chatgpt.com", link2: "", link3: "" },
          { name: "Minimum Subarray Sum", difficulty: "Easy", status: "completed", link1: "https://www.geeksforgeeks.org/problems/smallest-sum-contiguous-subarray/1", link2: "", link3: "" },
          { name: "Maximum Product Subarray", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/maximum-product-subarray/?utm_source=chatgpt.com", link2: "", link3: "" },
          { name: "Maximum Subarray Sum with One Deletion", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/description/", link2: "", link3: "" },
          { name: "Maximum Absolute Sum of Any Subarray", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/", link2: "", link3: "" },
          { name: "Maximum Sum in Circular Array Variant", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/maximum-sum-circular-subarray/?utm_source=chatgpt.com", link2: "", link3: "" },
          { name: "Subarray Sum Equals K (EASY)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/subarray-sum-equals-k/description/", link2: "", link3: "" },
          { name: "Find Pivot Index (EASY)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/find-pivot-index/description/", link2: "", link3: "" },
          { name: "Subarray Sums Divisible By K (Med)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/subarray-sums-divisible-by-k/description/", link2: "", link3: "" },
          { name: "Contiguous Array (MED)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/contiguous-array/description/", link2: "", link3: "" },
          { name: "Problem Challenge: Shortest Subarray With Sum at Least K (HARD)", difficulty: "Hard", status: "todo", link1: "https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/description/", link2: "", link3: "" },
          { name: "Problem Challenge: Count Range Sum (hard)", difficulty: "Hard", status: "todo", link1: "https://leetcode.com/problems/count-of-range-sum/description/", link2: "", link3: "" }
        ]
      }
    ]
  },
  {
    step: "Step 2",
    sectionId: "sec-intervals-stacks",
    sectionTitle: "Intervals, Stacks, Queues & Hash Maps",
    description: "Range merging, in-place list mutations, monotonic stack patterns, and fast dictionary lookups.",
    topics: [
      {
        id: "pat-5",
        name: "5. Pattern: Merge Intervals",
        problems: [
          { name: "Merge Intervals (medium)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/merge-intervals/description/", link2: "", link3: "" },
          { name: "Insert Interval (medium)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/insert-interval/", link2: "", link3: "" },
          { name: "Intervals Intersection (medium)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/interval-list-intersections/description/", link2: "", link3: "" },
          { name: "Overlapping Intervals", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/check-if-any-two-intervals-overlap-among-a-given-set-of-intervals/", link2: "", link3: "" },
          { name: "Problem Challenge 1: Minimum Meeting Rooms (hard)", difficulty: "Hard", status: "todo", link1: "https://www.geeksforgeeks.org/problems/attend-all-meetings-ii/1", link2: "", link3: "" },
          { name: "Problem Challenge 2: Maximum CPU Load (hard)", difficulty: "Hard", status: "todo", link1: "https://www.geeksforgeeks.org/maximum-cpu-load-from-the-given-list-of-jobs/", link2: "", link3: "" },
          { name: "Problem Challenge 3: Employee Free Time (hard)", difficulty: "Hard", status: "todo", link1: "https://www.codertrain.co/employee-free-time", link2: "", link3: "" }
        ]
      },
      {
        id: "pat-6",
        name: "6. Pattern: In-place Reversal of a LinkedList",
        problems: [
          { name: "Reverse a LinkedList (easy)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/reverse-linked-list/", link2: "", link3: "" },
          { name: "Reverse a Sub-list (medium)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/reverse-linked-list-ii/", link2: "", link3: "" },
          { name: "Reverse List in Pairs (Medium)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/swap-nodes-in-pairs/description/", link2: "", link3: "" },
          { name: "Reverse every K-element Sub-list (HARD)", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/reverse-nodes-in-k-group/", link2: "", link3: "" },
          { name: "Problem Challenge 1: Reverse nodes in EVEN Length Groups (HARD)", difficulty: "Hard", status: "todo", link1: "https://leetcode.com/problems/reverse-nodes-in-even-length-groups/description/", link2: "", link3: "" },
          { name: "Problem Challenge 2: Rotate a LinkedList (medium)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/rotate-list/", link2: "", link3: "" }
        ]
      },
      {
        id: "pat-7",
        name: "7. Pattern: Stack & Queues",
        problems: [
          { name: "Remove Adjacent Duplicates", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/description/", link2: "", link3: "" },
          { name: "Balanced Parentheses", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/valid-parentheses/description/", link2: "", link3: "" },
          { name: "Reverse a String", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/reverse-string/", link2: "", link3: "" },
          { name: "Next Greater Element (easy)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/next-greater-element-ii/description/", link2: "", link3: "" },
          { name: "Daily Temperatures (easy)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/daily-temperatures/", link2: "", link3: "" },
          { name: "Remove Nodes From Linked List (easy)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/remove-nodes-from-linked-list/", link2: "", link3: "" },
          { name: "Remove All Adjacent Duplicates in String II (medium)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/", link2: "", link3: "" },
          { name: "Simplify Path (Problem Challenge)", difficulty: "Medium", status: "todo", link1: "https://leetcode.com/problems/simplify-path/", link2: "", link3: "" },
          { name: "Remove K Digits (hard) Problem Challenge", difficulty: "Hard", status: "todo", link1: "https://leetcode.com/problems/remove-k-digits/", link2: "", link3: "" }
        ]
      },
      {
        id: "pat-8",
        name: "8. Pattern: Hash Maps & Dictionaries",
        problems: [
          { name: "First Non-repeating Character (easy)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/first-unique-character-in-a-string/", link2: "", link3: "" },
          { name: "Maximum Number of Balloons (easy)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/maximum-number-of-balloons/", link2: "", link3: "" },
          { name: "Longest Palindrome (easy)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/longest-palindrome/", link2: "", link3: "" },
          { name: "Ransom Note (easy)", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/ransom-note/", link2: "", link3: "" }
        ]
      }
    ]
  },
  {
    step: "Step 3",
    sectionId: "sec-binarysearch-heaps",
    sectionTitle: "Binary Search, Heaps & Priority Queues",
    description: "Search space partitioning, binary search on answers, Kth top element prioritization, and streaming medians.",
    topics: [
      {
        id: "pat-9",
        name: "9. Pattern: Binary Search",
        problems: [
          { name: "Binary Search Basic", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/binary-search/", link2: "", link3: "" },
          { name: "Upper Bound / Ceiling", difficulty: "Easy", status: "completed", link1: "https://www.geeksforgeeks.org/problems/ceil-in-a-sorted-array/1", link2: "", link3: "" },
          { name: "First and Last Position of Element in Sorted Array", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/", link2: "", link3: "" },
          { name: "Count Number of Occurrences", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/number-of-occurrence2259/1", link2: "", link3: "" },
          { name: "Search in Infinite Sorted Array", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/find-position-element-sorted-array-infinite-numbers/", link2: "", link3: "" },
          { name: "Peak Index in Mountain Array", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/peak-index-in-a-mountain-array/", link2: "", link3: "" },
          { name: "Find Peak Element in Mountain Range", difficulty: "Medium", status: "todo", link1: "https://leetcode.com/problems/find-peak-element/", link2: "", link3: "" },
          { name: "Find Minimum in Rotated Sorted Array", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", link2: "", link3: "" },
          { name: "Find Number of Rotations to Sorted Array", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/rotation4723/1", link2: "", link3: "" },
          { name: "Search in Rotated Sorted Array", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/search-in-rotated-sorted-array/description/", link2: "", link3: "" },
          { name: "KOKO Eating Bananas", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/koko-eating-bananas/", link2: "", link3: "" },
          { name: "Minimum Number of Days to Make M Bouquets", difficulty: "Medium", status: "todo", link1: "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/", link2: "", link3: "" },
          { name: "Aggressive Cows", difficulty: "Hard", status: "completed", link1: "https://www.geeksforgeeks.org/problems/aggressive-cows/1", link2: "", link3: "" },
          { name: "H-Index 2", difficulty: "Medium", status: "todo", link1: "https://leetcode.com/problems/h-index-ii/description/", link2: "", link3: "" },
          { name: "Max Candies Allocated to K Children", difficulty: "Medium", status: "todo", link1: "https://leetcode.com/problems/maximum-candies-allocated-to-k-children/description/", link2: "", link3: "" },
          { name: "Capacity to Ship Packages within D Days", difficulty: "Medium", status: "todo", link1: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/description/", link2: "", link3: "" },
          { name: "Book Allocation Problem", difficulty: "Hard", status: "completed", link1: "https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1", link2: "", link3: "" },
          { name: "Split Array Largest Sum", difficulty: "Hard", status: "todo", link1: "https://leetcode.com/problems/split-array-largest-sum/description/", link2: "", link3: "" },
          { name: "Search 2D Matrix", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/search-a-2d-matrix/", link2: "", link3: "" },
          { name: "Search 2D Matrix II (Hard)", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/search-a-2d-matrix-ii/description/", link2: "", link3: "" },
          { name: "Kth Smallest Element in Sorted Matrix", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/description/", link2: "", link3: "" },
          { name: "Kth Smallest in Multiplication Matrix", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/description/", link2: "", link3: "" },
          { name: "Median of Two Sorted Arrays", difficulty: "Hard", status: "revision", link1: "https://leetcode.com/problems/median-of-two-sorted-arrays/", link2: "", link3: "" }
        ]
      },
      {
        id: "pat-10",
        name: "10. Pattern: Heaps & Priority Queues",
        problems: [
          { name: "Kth Smallest Element in Array", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/kth-smallest-element5635/1", link2: "", link3: "" },
          { name: "Kth Largest Element in Array", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/kth-largest-element-in-an-array/description/", link2: "", link3: "" },
          { name: "Top K Frequent Elements", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/top-k-frequent-elements/description/", link2: "", link3: "" },
          { name: "Top K Frequent Words", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/top-k-frequent-words/description/", link2: "", link3: "" },
          { name: "K Closest Points to Origin", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/k-closest-points-to-origin/description/", link2: "", link3: "" },
          { name: "Find K Closest Elements", difficulty: "Medium", status: "todo", link1: "https://leetcode.com/problems/find-k-closest-elements/description/", link2: "", link3: "" },
          { name: "Kth Weakest Row in Matrix", difficulty: "Easy", status: "todo", link1: "https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/description/", link2: "", link3: "" },
          { name: "Merge K Sorted Arrays", difficulty: "Hard", status: "completed", link1: "https://www.geeksforgeeks.org/problems/merge-k-sorted-arrays/1", link2: "", link3: "" },
          { name: "Last Stone Weight", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/last-stone-weight/description/", link2: "", link3: "" },
          { name: "Task Scheduler", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/task-scheduler/description/", link2: "", link3: "" },
          { name: "Reorganize String", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/reorganize-string/", link2: "", link3: "" },
          { name: "Minimum Number of Refueling Stops", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/minimum-number-of-refueling-stops/description/", link2: "", link3: "" },
          { name: "IPO (Capital Maximization)", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/ipo/description/", link2: "", link3: "" },
          { name: "Course Schedule III", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/course-schedule-iii/description/", link2: "", link3: "" },
          { name: "Find Median from Data Stream", difficulty: "Hard", status: "starred", link1: "https://leetcode.com/problems/find-median-from-data-stream/description/", link2: "", link3: "" },
          { name: "Sliding Window Median (Hard)", difficulty: "Hard", status: "starred", link1: "https://leetcode.com/problems/sliding-window-median/description/", link2: "", link3: "" }
        ]
      }
    ]
  },
  {
    step: "Step 4",
    sectionId: "sec-recursion-backtracking",
    sectionTitle: "Recursion & Backtracking",
    description: "Decision tree state space search, combination generations, subset exploration, and pruning strategies.",
    topics: [
      {
        id: "pat-11",
        name: "11. Pattern: Recursion & Backtracking",
        problems: [
          { name: "Fibonacci Number", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/fibonacci-number/description/", link2: "https://www.youtube.com/watch?v=j4wjZqhMqc&t", link3: "" },
          { name: "Check if String is Palindrome", difficulty: "Easy", status: "completed", link1: "https://www.geeksforgeeks.org/problems/palindrome-string0817/1", link2: "https://www.youtube.com/watch?v=j4wjZqhMqc&t", link3: "" },
          { name: "Check if Array is Sorted", difficulty: "Easy", status: "completed", link1: "https://www.geeksforgeeks.org/problems/check-if-an-array-is-sorted0701/1", link2: "https://www.youtube.com/watch?v=-gC-QEdpvO4", link3: "" },
          { name: "Sum of Digits of a Number", difficulty: "Easy", status: "completed", link1: "https://www.geeksforgeeks.org/problems/sum-of-digits1742/1", link2: "https://www.youtube.com/watch?v=-gC-QEdpvO4", link3: "" },
          { name: "Remove Occurrences of a Character in String", difficulty: "Easy", status: "completed", link1: "https://www.geeksforgeeks.org/problems/remove-all-occurrences-of-a-character-in-a-string/1", link2: "https://www.youtube.com/watch?v=-gC-QEdpvO4", link3: "" },
          { name: "Generate Parentheses", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/generate-parentheses/description/", link2: "", link3: "" },
          { name: "Letter Combinations of a Phone Number", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/description/", link2: "https://www.youtube.com/watch?v=lKfit6uFOcs", link3: "" },
          { name: "Permutations", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/permutations/description/", link2: "", link3: "" },
          { name: "Combination Sum", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/combination-sum/description/", link2: "", link3: "" },
          { name: "Palindrome Partitioning", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/palindrome-partitioning/description/", link2: "", link3: "" }
        ]
      }
    ]
  },
  {
    step: "Step 5",
    sectionId: "sec-trees",
    sectionTitle: "Trees, BST & Tree Construction",
    description: "Hierarchical structures, BFS level order traversals, Binary Search Tree properties, ancestor queries, and tree reconstruction.",
    topics: [
      {
        id: "pat-12",
        name: "12. Pattern: Tree Traversals, Validation & Construction",
        problems: [
          { name: "Binary Tree Inorder Traversal", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/binary-tree-inorder-traversal/description/", link2: "", link3: "" },
          { name: "Binary Tree Preorder Traversal", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/binary-tree-preorder-traversal/description/", link2: "", link3: "" },
          { name: "Binary Tree Postorder Traversal", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/binary-tree-postorder-traversal/description/", link2: "", link3: "" },
          { name: "Binary Tree Level Order Traversal", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/binary-tree-level-order-traversal/description/", link2: "", link3: "" },
          { name: "Binary Tree Zigzag Level Order Traversal", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/description/", link2: "", link3: "" },
          { name: "Binary Tree Level Order Traversal II", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/binary-tree-level-order-traversal-ii/description/", link2: "", link3: "" },
          { name: "Invert Binary Tree", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/invert-binary-tree/description/", link2: "", link3: "" },
          { name: "Symmetric Tree", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/symmetric-tree/description/", link2: "", link3: "" },
          { name: "Same Tree", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/same-tree/description/", link2: "", link3: "" },
          { name: "Subtree of Another Tree", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/subtree-of-another-tree/description/", link2: "", link3: "" },
          { name: "Flip Equivalent Binary Trees", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/flip-equivalent-binary-trees/description/", link2: "", link3: "" },
          { name: "Lowest Common Ancestor of Binary Tree (LCA)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/description/", link2: "", link3: "" },
          { name: "Search in a Binary Search Tree", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/search-in-a-binary-search-tree/", link2: "", link3: "" },
          { name: "Lowest Common Ancestor of a BST", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/description/", link2: "", link3: "" },
          { name: "Lowest Common Ancestor of Deepest Leaves", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/description/", link2: "", link3: "" },
          { name: "Two Sum IV - Input is a BST", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/description/", link2: "", link3: "" },
          { name: "Kth Smallest Element in a BST", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/description/", link2: "", link3: "" },
          { name: "Minimum Depth of Binary Tree", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/minimum-depth-of-binary-tree/description/", link2: "", link3: "" },
          { name: "Maximum Depth of Binary Tree", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/maximum-depth-of-binary-tree/description/", link2: "", link3: "" },
          { name: "Balanced Binary Tree", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/balanced-binary-tree/description/", link2: "", link3: "" },
          { name: "Diameter of Binary Tree", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/diameter-of-binary-tree/description/", link2: "", link3: "" },
          { name: "Check Completeness of a Binary Tree", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/check-completeness-of-a-binary-tree/description/", link2: "", link3: "" },
          { name: "Validate Binary Search Tree", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/validate-binary-search-tree/description/", link2: "", link3: "" },
          { name: "Recover Binary Search Tree", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/recover-binary-search-tree/description/", link2: "", link3: "" },
          { name: "Path Sum", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/path-sum/description/", link2: "", link3: "" },
          { name: "Path Sum II", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/path-sum-ii/", link2: "", link3: "" },
          { name: "Sum Root to Leaf Numbers", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/sum-root-to-leaf-numbers/description/", link2: "", link3: "" },
          { name: "Binary Tree Maximum Path Sum", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/binary-tree-maximum-path-sum/description/", link2: "", link3: "" },
          { name: "Construct Tree from Preorder and Inorder", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/description/", link2: "", link3: "" },
          { name: "Construct Tree from Postorder and Inorder", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/description/", link2: "", link3: "" },
          { name: "Sorted Array to BST", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/description/", link2: "", link3: "" }
        ]
      }
    ]
  },
  {
    step: "Step 6",
    sectionId: "sec-graphs-dp",
    sectionTitle: "Graphs & Dynamic Programming (DP Series)",
    description: "Graph traversals, shortest path algorithms (Dijkstra, Bellman-Ford, Prim MST), and memoization/tabulation DP episodes.",
    topics: [
      {
        id: "pat-13",
        name: "13. Pattern: Graph Algorithms",
        problems: [
          { name: "Construct Adjacency List from EDGES+Nodes", difficulty: "Easy", status: "completed", link1: "https://www.geeksforgeeks.org/problems/print-adjacency-list-1587115620/1", link2: "", link3: "" },
          { name: "Graph DFS Traversal", difficulty: "Easy", status: "completed", link1: "https://www.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1", link2: "", link3: "" },
          { name: "Graph BFS Traversal", difficulty: "Easy", status: "completed", link1: "https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1", link2: "", link3: "" },
          { name: "Number of Islands", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/number-of-islands/description/", link2: "", link3: "" },
          { name: "Number of Provinces", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/number-of-provinces/description/", link2: "", link3: "" },
          { name: "Rotten Oranges", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/rotting-oranges/", link2: "", link3: "" },
          { name: "Cycle Detection in Undirected Graph", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1", link2: "", link3: "" },
          { name: "Cycle Detection in Directed Graph", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1", link2: "", link3: "" },
          { name: "Topological Sort", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/topological-sort/1", link2: "", link3: "" },
          { name: "Bipartite Graph / Graph Coloring", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/is-graph-bipartite/", link2: "", link3: "" },
          { name: "Surrounded Regions", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/surrounded-regions/", link2: "", link3: "" },
          { name: "Shortest Path in Non-Weighted Graph", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/shortest-path-in-undirected-graph-having-unit-distance/1", link2: "", link3: "" },
          { name: "Dijkstra's Shortest Path Algorithm", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1", link2: "", link3: "" },
          { name: "Network Delay Time", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/network-delay-time/", link2: "", link3: "" },
          { name: "Path With Minimum Effort", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/path-with-minimum-effort/", link2: "", link3: "" },
          { name: "Swim in Rising Water", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/swim-in-rising-water/", link2: "", link3: "" },
          { name: "Bellman Ford Algorithm", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1", link2: "", link3: "" },
          { name: "Cheapest Path in K Stops", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/cheapest-flights-within-k-stops/description/", link2: "", link3: "" },
          { name: "Prim MST", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1", link2: "", link3: "" },
          { name: "Word Ladder", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/word-ladder/", link2: "", link3: "" }
        ]
      },
      {
        id: "pat-14",
        name: "14. Pattern: Dynamic Programming (DP Episodes)",
        problems: [
          { name: "Episode-02: Fibonacci Number", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/fibonacci-number/description/", link2: "", link3: "" },
          { name: "Episode-03: Climbing Stairs", difficulty: "Easy", status: "completed", link1: "https://leetcode.com/problems/climbing-stairs/description/", link2: "", link3: "" },
          { name: "Episode-04: House Robber", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/house-robber/", link2: "", link3: "" },
          { name: "Episode-05: 0/1 Knapsack", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1", link2: "", link3: "" },
          { name: "Episode-06: Tabulation Intro", difficulty: "Easy", status: "completed", link1: "", link2: "", link3: "" },
          { name: "Episode-07: 0/1 Knapsack Tabulation", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1", link2: "", link3: "" },
          { name: "Episode-08: Subset Sum", difficulty: "Medium", status: "completed", link1: "https://www.geeksforgeeks.org/problems/subset-sum-problem-1611555638/1", link2: "", link3: "" },
          { name: "Episode-09: Target Sum", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/target-sum-1626326450/1", link2: "", link3: "" },
          { name: "Episode-10: Longest Increasing Subsequence (LIS)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/longest-increasing-subsequence/", link2: "", link3: "" },
          { name: "Episode-11: LIS Tabulation", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/longest-increasing-subsequence/", link2: "", link3: "" },
          { name: "Episode-12: Longest Common Subsequence (LCS)", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/longest-common-subsequence/description/", link2: "", link3: "" },
          { name: "Episode-13: Unique Paths", difficulty: "Medium", status: "completed", link1: "https://leetcode.com/problems/unique-paths/description/", link2: "", link3: "" },
          { name: "Episode-14: Buy & Sell Stock I, II, III, IV", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/", link2: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/description/", link3: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/description/" },
          { name: "Episode-15: Min Cost to Cut a Stick", difficulty: "Hard", status: "completed", link1: "https://leetcode.com/problems/minimum-cost-to-cut-a-stick/", link2: "", link3: "" },
          { name: "Episode-16: DP Revision & Practice", difficulty: "Medium", status: "completed", link1: "", link2: "", link3: "" }
        ]
      }
    ]
  }
];
