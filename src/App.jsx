import React, { useState } from 'react';
import { Code, CheckCircle, XCircle, Play, RotateCcw, Trophy, BookOpen, ChevronDown, ChevronUp, Lightbulb, Lock } from 'lucide-react';

const PROBLEMS = [
  // MULTIPLE POINTERS
  {
    id: 1,
    pattern: "Multiple Pointers",
    difficulty: "Easy",
    title: "Two Sum (Sorted Array)",
    description: "Given a sorted array and a target, find two numbers that add up to the target. Return their indices.",
    examples: [
      { input: "arr = [1,2,3,4,5], target = 7", output: "[1, 4]" },
      { input: "arr = [2,3,4], target = 6", output: "[0, 2]" }
    ],
    hints: [
      "Since the array is sorted, you can use two pointers starting from both ends.",
      "If the sum is too small, move the left pointer right. If too large, move the right pointer left.",
      "Time complexity should be O(n) with no extra space needed."
    ],
    starterCode: `function twoSumSorted(arr, target) {
  // Your code here
  
}`,
    solution: `function twoSumSorted(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === target) {
      return [left, right];
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  return null;
}`,
    testCases: [
      { input: [[1,2,3,4,5], 7], expected: [1, 4] },
      { input: [[2,3,4], 6], expected: [0, 2] }
    ]
  },
  {
    id: 2,
    pattern: "Multiple Pointers",
    difficulty: "Easy",
    title: "Is Palindrome",
    description: "Check if a string is a palindrome using two pointers.",
    examples: [
      { input: 's = "racecar"', output: "true" },
      { input: 's = "hello"', output: "false" }
    ],
    hints: [
      "Use two pointers: one at the start and one at the end.",
      "Compare characters and move pointers towards the center.",
      "If any pair doesn't match, it's not a palindrome."
    ],
    starterCode: `function isPalindrome(s) {
  // Your code here
  
}`,
    solution: `function isPalindrome(s) {
  let left = 0;
  let right = s.length - 1;
  
  while (left < right) {
    if (s[left] !== s[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}`,
    testCases: [
      { input: ["racecar"], expected: true },
      { input: ["hello"], expected: false }
    ]
  },
  {
    id: 3,
    pattern: "Multiple Pointers",
    difficulty: "Medium",
    title: "Three Sum",
    description: "Find all unique triplets in the array that sum to zero.",
    examples: [
      { input: "arr = [-1,0,1,2,-1,-4]", output: "[[-1,-1,2],[-1,0,1]]" }
    ],
    hints: [
      "First, sort the array to make it easier to avoid duplicates.",
      "Fix one number and use two pointers for the remaining two numbers.",
      "Skip duplicate values to avoid duplicate triplets in the result.",
      "Time complexity: O(n²)"
    ],
    starterCode: `function threeSum(arr) {
  // Your code here
  
}`,
    solution: `function threeSum(arr) {
  arr.sort((a, b) => a - b);
  const result = [];
  
  for (let i = 0; i < arr.length - 2; i++) {
    if (i > 0 && arr[i] === arr[i - 1]) continue;
    
    let left = i + 1;
    let right = arr.length - 1;
    
    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];
      
      if (sum === 0) {
        result.push([arr[i], arr[left], arr[right]]);
        while (left < right && arr[left] === arr[left + 1]) left++;
        while (left < right && arr[right] === arr[right - 1]) right--;
        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  return result;
}`,
    testCases: [
      { input: [[-1,0,1,2,-1,-4]], expected: [[-1,-1,2],[-1,0,1]] }
    ]
  },
  
  // SLIDING WINDOW
  {
    id: 4,
    pattern: "Sliding Window",
    difficulty: "Easy",
    title: "Max Subarray Sum",
    description: "Find the maximum sum of k consecutive elements in an array.",
    examples: [
      { input: "arr = [1,2,3,4,5], k = 3", output: "12" },
      { input: "arr = [2,1,5,1,3,2], k = 3", output: "9" }
    ],
    hints: [
      "Calculate the sum of the first k elements.",
      "Slide the window by removing the leftmost element and adding the next element.",
      "Keep track of the maximum sum seen so far.",
      "Time complexity: O(n)"
    ],
    starterCode: `function maxSubarraySum(arr, k) {
  // Your code here
  
}`,
    solution: `function maxSubarraySum(arr, k) {
  if (arr.length < k) return null;
  
  let maxSum = 0;
  for (let i = 0; i < k; i++) {
    maxSum += arr[i];
  }
  
  let windowSum = maxSum;
  for (let i = k; i < arr.length; i++) {
    windowSum = windowSum - arr[i - k] + arr[i];
    maxSum = Math.max(maxSum, windowSum);
  }
  
  return maxSum;
}`,
    testCases: [
      { input: [[1,2,3,4,5], 3], expected: 12 },
      { input: [[2,1,5,1,3,2], 3], expected: 9 }
    ]
  },
  {
    id: 5,
    pattern: "Sliding Window",
    difficulty: "Medium",
    title: "Longest Substring Without Repeating",
    description: "Find the length of the longest substring without repeating characters.",
    examples: [
      { input: 's = "abcabcbb"', output: "3" },
      { input: 's = "bbbbb"', output: "1" }
    ],
    hints: [
      "Use a Set to track characters in the current window.",
      "Expand the window by adding characters. If duplicate found, shrink from left.",
      "Keep track of the maximum window size.",
      "Two pointers technique with a sliding window."
    ],
    starterCode: `function longestUniqueSubstring(s) {
  // Your code here
  
}`,
    solution: `function longestUniqueSubstring(s) {
  const seen = new Set();
  let left = 0;
  let maxLen = 0;
  
  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left]);
      left++;
    }
    seen.add(s[right]);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  
  return maxLen;
}`,
    testCases: [
      { input: ["abcabcbb"], expected: 3 },
      { input: ["bbbbb"], expected: 1 }
    ]
  },
  
  // FREQUENCY COUNTER
  {
    id: 6,
    pattern: "Frequency Counter",
    difficulty: "Easy",
    title: "Are Anagrams",
    description: "Check if two strings are anagrams of each other.",
    examples: [
      { input: 's1 = "listen", s2 = "silent"', output: "true" },
      { input: 's1 = "hello", s2 = "world"', output: "false" }
    ],
    hints: [
      "If lengths are different, they can't be anagrams.",
      "Count the frequency of each character in the first string.",
      "Decrease the frequency for each character in the second string.",
      "If any character is missing or count goes negative, return false."
    ],
    starterCode: `function areAnagrams(s1, s2) {
  // Your code here
  
}`,
    solution: `function areAnagrams(s1, s2) {
  if (s1.length !== s2.length) return false;
  
  const freq = {};
  
  for (let char of s1) {
    freq[char] = (freq[char] || 0) + 1;
  }
  
  for (let char of s2) {
    if (!freq[char]) return false;
    freq[char]--;
  }
  
  return true;
}`,
    testCases: [
      { input: ["listen", "silent"], expected: true },
      { input: ["hello", "world"], expected: false }
    ]
  },
  
  // DYNAMIC PROGRAMMING
  {
    id: 7,
    pattern: "Dynamic Programming",
    difficulty: "Easy",
    title: "Climbing Stairs",
    description: "You can climb 1 or 2 steps at a time. How many ways to reach the top?",
    examples: [
      { input: "n = 3", output: "3" },
      { input: "n = 5", output: "8" }
    ],
    hints: [
      "This is similar to the Fibonacci sequence.",
      "At each step, you can come from either 1 step below or 2 steps below.",
      "ways(n) = ways(n-1) + ways(n-2)",
      "You can solve this with O(1) space using two variables."
    ],
    starterCode: `function climbStairs(n) {
  // Your code here
  
}`,
    solution: `function climbStairs(n) {
  if (n <= 2) return n;
  
  let prev2 = 1, prev1 = 2;
  
  for (let i = 3; i <= n; i++) {
    const current = prev1 + prev2;
    prev2 = prev1;
    prev1 = current;
  }
  return prev1;
}`,
    testCases: [
      { input: [3], expected: 3 },
      { input: [5], expected: 8 }
    ]
  },
  {
    id: 8,
    pattern: "Dynamic Programming",
    difficulty: "Medium",
    title: "Coin Change",
    description: "Find minimum number of coins needed to make up the amount.",
    examples: [
      { input: "coins = [1,2,5], amount = 11", output: "3" },
      { input: "coins = [2], amount = 3", output: "-1" }
    ],
    hints: [
      "Use bottom-up DP: build solutions for smaller amounts first.",
      "For each amount, try using each coin and take the minimum.",
      "Initialize dp[0] = 0 (zero coins needed for amount 0).",
      "dp[i] = min(dp[i], dp[i - coin] + 1) for each coin."
    ],
    starterCode: `function coinChange(coins, amount) {
  // Your code here
  
}`,
    solution: `function coinChange(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  
  for (let i = 1; i <= amount; i++) {
    for (let coin of coins) {
      if (i - coin >= 0) {
        dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
    testCases: [
      { input: [[1,2,5], 11], expected: 3 },
      { input: [[2], 3], expected: -1 }
    ]
  },
  
  // BACKTRACKING
  {
    id: 9,
    pattern: "Backtracking",
    difficulty: "Medium",
    title: "Subsets",
    description: "Generate all possible subsets of an array.",
    examples: [
      { input: "nums = [1,2,3]", output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]" }
    ],
    hints: [
      "For each element, you have two choices: include it or exclude it.",
      "Use recursion to explore all possibilities.",
      "Add current path to result before exploring further.",
      "Backtrack by removing the last added element."
    ],
    starterCode: `function subsets(nums) {
  // Your code here
  
}`,
    solution: `function subsets(nums) {
  const result = [];
  
  function backtrack(start, path) {
    result.push([...path]);
    
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1, path);
      path.pop();
    }
  }
  
  backtrack(0, []);
  return result;
}`,
    testCases: [
      { input: [[1,2,3]], expected: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]] }
    ]
  },
  
  // DIVIDE AND CONQUER
  {
    id: 10,
    pattern: "Divide and Conquer",
    difficulty: "Easy",
    title: "Binary Search",
    description: "Find the index of target in a sorted array. Return -1 if not found.",
    examples: [
      { input: "arr = [1,2,3,4,5,6], target = 4", output: "3" },
      { input: "arr = [1,2,3,4,5,6], target = 7", output: "-1" }
    ],
    hints: [
      "Start with pointers at both ends of the array.",
      "Check the middle element. If it matches, return its index.",
      "If target is smaller, search in the left half. If larger, search right half.",
      "Time complexity: O(log n)"
    ],
    starterCode: `function binarySearch(arr, target) {
  // Your code here
  
}`,
    solution: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}`,
    testCases: [
      { input: [[1,2,3,4,5,6], 4], expected: 3 },
      { input: [[1,2,3,4,5,6], 7], expected: -1 }
    ]
  }
];

export default function AlgorithmPracticeApp() {
  const [selectedProblem, setSelectedProblem] = useState(PROBLEMS[0]);
  const [code, setCode] = useState(selectedProblem.starterCode);
  const [showSolution, setShowSolution] = useState(false);
  const [testResults, setTestResults] = useState([]);
  const [selectedPattern, setSelectedPattern] = useState("All");
  const [showDescription, setShowDescription] = useState(true);
  const [hintsRevealed, setHintsRevealed] = useState([]);

  const patterns = ["All", ...new Set(PROBLEMS.map(p => p.pattern))];
  const filteredProblems = selectedPattern === "All" 
    ? PROBLEMS 
    : PROBLEMS.filter(p => p.pattern === selectedPattern);

  const handleProblemSelect = (problem) => {
    setSelectedProblem(problem);
    setCode(problem.starterCode);
    setShowSolution(false);
    setTestResults([]);
    setHintsRevealed([]);
  };

  const runTests = () => {
    try {
      const results = [];
      const func = eval(`(${code})`);
      
      for (let test of selectedProblem.testCases) {
        try {
          const result = func(...test.input);
          const passed = JSON.stringify(result) === JSON.stringify(test.expected);
          results.push({ passed, result, expected: test.expected, input: test.input });
        } catch (error) {
          results.push({ passed: false, error: error.message, input: test.input });
        }
      }
      setTestResults(results);
    } catch (error) {
      alert("Syntax Error: " + error.message);
    }
  };

  const toggleSolution = () => {
    if (!showSolution) {
      setCode(selectedProblem.solution);
    } else {
      setCode(selectedProblem.starterCode);
    }
    setShowSolution(!showSolution);
    setTestResults([]);
  };

  const resetCode = () => {
    setCode(selectedProblem.starterCode);
    setShowSolution(false);
    setTestResults([]);
    setHintsRevealed([]);
  };

  const revealHint = (index) => {
    if (!hintsRevealed.includes(index)) {
      setHintsRevealed([...hintsRevealed, index]);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case "Easy": return "text-green-600 bg-green-50";
      case "Medium": return "text-yellow-600 bg-yellow-50";
      case "Hard": return "text-red-600 bg-red-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  const solvedCount = PROBLEMS.length;
  const totalCount = PROBLEMS.length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Code className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Algorithm Practice</h1>
                <p className="text-sm text-gray-500">Master coding interview patterns</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
              <Trophy className="text-blue-600" size={20} />
              <span className="font-semibold text-blue-900">{solvedCount}/{totalCount}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Sidebar - Problem List */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-sm border h-fit">
            <div className="p-4 border-b">
              <h2 className="font-semibold text-gray-900 mb-3">Problems</h2>
              <select 
                value={selectedPattern}
                onChange={(e) => setSelectedPattern(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                {patterns.map(pattern => (
                  <option key={pattern} value={pattern}>{pattern}</option>
                ))}
              </select>
            </div>
            
            <div className="divide-y max-h-[600px] overflow-y-auto">
              {filteredProblems.map((problem) => (
                <button
                  key={problem.id}
                  onClick={() => handleProblemSelect(problem)}
                  className={`w-full text-left p-4 hover:bg-gray-50 transition-colors ${
                    selectedProblem.id === problem.id ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <span className="font-medium text-gray-900 text-sm">{problem.title}</span>
                    <CheckCircle className="text-gray-300 flex-shrink-0" size={16} />
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(problem.difficulty)}`}>
                      {problem.difficulty}
                    </span>
                    <span className="text-xs text-gray-500">{problem.pattern}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-4">
            {/* Problem Description */}
            <div className="bg-white rounded-lg shadow-sm border">
              <button
                onClick={() => setShowDescription(!showDescription)}
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50"
              >
                <div className="flex items-center gap-2">
                  <BookOpen size={20} className="text-blue-600" />
                  <h3 className="font-semibold text-gray-900">{selectedProblem.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(selectedProblem.difficulty)}`}>
                    {selectedProblem.difficulty}
                  </span>
                </div>
                {showDescription ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              
              {showDescription && (
                <div className="px-4 pb-4 space-y-4">
                  <p className="text-gray-700">{selectedProblem.description}</p>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Examples:</h4>
                    {selectedProblem.examples.map((ex, idx) => (
                      <div key={idx} className="bg-gray-50 p-3 rounded-lg mb-2 font-mono text-sm">
                        <div className="text-gray-600">Input: {ex.input}</div>
                        <div className="text-gray-900">Output: {ex.output}</div>
                      </div>
                    ))}
                  </div>

                  {/* Hints Section */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Lightbulb className="text-yellow-500" size={20} />
                      Hints
                    </h4>
                    <div className="space-y-2">
                      {selectedProblem.hints.map((hint, idx) => (
                        <div key={idx}>
                          {hintsRevealed.includes(idx) ? (
                            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded">
                              <div className="flex items-start gap-2">
                                <Lightbulb className="text-yellow-600 flex-shrink-0 mt-0.5" size={16} />
                                <p className="text-sm text-gray-700">{hint}</p>
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => revealHint(idx)}
                              className="w-full bg-gray-100 hover:bg-gray-200 p-3 rounded-lg transition-colors flex items-center justify-between group"
                            >
                              <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <Lock size={14} className="text-gray-400 group-hover:text-gray-600" />
                                Hint {idx + 1}
                              </span>
                              <span className="text-xs text-gray-500">Click to reveal</span>
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Code Editor */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Code Editor</h3>
                <div className="flex gap-2">
                  <button
                    onClick={resetCode}
                    className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <RotateCcw size={16} />
                    Reset
                  </button>
                  <button
                    onClick={toggleSolution}
                    className="flex items-center gap-2 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    <BookOpen size={16} />
                    {showSolution ? "Hide" : "Show"} Solution
                  </button>
                  <button
                    onClick={runTests}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Play size={16} />
                    Run Tests
                  </button>
                </div>
              </div>
              
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full p-4 font-mono text-sm focus:outline-none resize-none bg-gray-50"
                rows={15}
                spellCheck={false}
              />
            </div>

            {/* Test Results */}
            {testResults.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-4 border-b">
                  <h3 className="font-semibold text-gray-900">Test Results</h3>
                </div>
                <div className="p-4 space-y-3">
                  {testResults.map((result, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg border-2 ${
                        result.passed
                          ? 'bg-green-50 border-green-200'
                          : 'bg-red-50 border-red-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {result.passed ? (
                          <CheckCircle className="text-green-600" size={20} />
                        ) : (
                          <XCircle className="text-red-600" size={20} />
                        )}
                        <span className="font-semibold">
                          Test Case {idx + 1}: {result.passed ? 'Passed' : 'Failed'}
                        </span>
                      </div>
                      
                      <div className="font-mono text-sm space-y-1">
                        <div className="text-gray-600">
                          Input: {JSON.stringify(result.input)}
                        </div>
                        {result.error ? (
                          <div className="text-red-600">Error: {result.error}</div>
                        ) : (
                          <>
                            <div className="text-gray-900">
                              Output: {JSON.stringify(result.result)}
                            </div>
                            <div className="text-gray-600">
                              Expected: {JSON.stringify(result.expected)}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  <div className="text-center pt-2">
                    <span className="text-lg font-bold">
                      {testResults.filter(r => r.passed).length} / {testResults.length} Passed
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}