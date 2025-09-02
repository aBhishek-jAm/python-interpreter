// frontend/questions.js
// Sample questions data (in a real application, this would come from the backend)
const questions = [
    {
        id: 1,
        title: "Two Sum",
        description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
        example: "Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]",
        test_cases: [
            {input: "two_sum([2,7,11,15], 9)", output: "[0, 1]"},
            {input: "two_sum([3,2,4], 6)", output: "[1, 2]"},
            {input: "two_sum([3,3], 6)", output: "[0, 1]"}
        ]
    },
    {
        id: 2,
        title: "Reverse String",
        description: "Write a function that reverses a string.",
        example: "Input: \"hello\"\nOutput: \"olleh\"",
        test_cases: [
            {input: "reverse_string('hello')", output: "olleh"},
            {input: "reverse_string('Python')", output: "nohtyP"},
            {input: "reverse_string('')", output: ""}
        ]
    }
];