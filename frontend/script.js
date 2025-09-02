// frontend/script.js
document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const questionsContainer = document.getElementById('questions-container');
    const questionTitle = document.getElementById('question-title');
    const questionDescription = document.getElementById('question-description');
    const questionExample = document.getElementById('question-example');
    const codeEditor = document.getElementById('code-editor');
    const runBtn = document.getElementById('run-btn');
    const submitBtn = document.getElementById('submit-btn');
    const testResults = document.getElementById('test-results');
    const timerElement = document.getElementById('timer');
    const warningModal = document.getElementById('warning-modal');
    const warningCount = document.getElementById('warning-count');
    const acknowledgeBtn = document.getElementById('acknowledge-btn');
    
    // State variables
    let currentQuestion = null;
    let timeLeft = 20 * 60; // 20 minutes in seconds
    let timerInterval = null;
    let warningCounter = 0;
    let isSubmitted = false;
    
    // Initialize the application
    function init() {
        loadQuestions();
        startTimer();
        setupEventListeners();
        setupTabChangeDetection();
    }
    
    // Load questions into the sidebar
    function loadQuestions() {
        questions.forEach(question => {
            const li = document.createElement('li');
            li.textContent = `${question.id}. ${question.title}`;
            li.dataset.id = question.id;
            li.addEventListener('click', () => selectQuestion(question.id));
            questionsContainer.appendChild(li);
        });
        
        // Select the first question by default
        if (questions.length > 0) {
            selectQuestion(questions[0].id);
        }
    }
    
    // Select a question to display
    function selectQuestion(questionId) {
        // Update active question in sidebar
        const questionItems = questionsContainer.querySelectorAll('li');
        questionItems.forEach(item => {
            if (parseInt(item.dataset.id) === questionId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
        
        // Find the question data
        currentQuestion = questions.find(q => q.id === questionId);
        
        // Update question display
        if (currentQuestion) {
            questionTitle.textContent = `${currentQuestion.id}. ${currentQuestion.title}`;
            questionDescription.textContent = currentQuestion.description;
            questionExample.textContent = `Example:\n${currentQuestion.example}`;
            
            // Provide starter code based on language
            const language = document.getElementById('language').value;
            codeEditor.value = getStarterCode(language, currentQuestion.id);
        }
    }
    
    // Get starter code based on language and question
    function getStarterCode(language, questionId) {
        switch(language) {
            case 'python':
                if (questionId === 1) {
                    return 'def two_sum(nums, target):\n    # Your code here\n    pass';
                } else if (questionId === 2) {
                    return 'def reverse_string(s):\n    # Your code here\n    pass';
                }
                break;
            case 'java':
                if (questionId === 1) {
                    return 'public class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Your code here\n        return new int[0];\n    }\n}';
                } else if (questionId === 2) {
                    return 'public class Solution {\n    public String reverseString(String s) {\n        // Your code here\n        return "";\n    }\n}';
                }
                break;
            case 'cpp':
                if (questionId === 1) {
                    return '#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Your code here\n        return {};\n    }\n};';
                } else if (questionId === 2) {
                    return '#include <string>\nusing namespace std;\n\nclass Solution {\npublic:\n    string reverseString(string s) {\n        // Your code here\n        return "";\n    }\n};';
                }
                break;
            case 'c':
                if (questionId === 1) {
                    return '/**\n * Note: The returned array must be malloced, assume caller calls free().\n */\nint* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    // Your code here\n    return NULL;\n}';
                } else if (questionId === 2) {
                    return 'char* reverseString(char* s) {\n    // Your code here\n    return "";\n}';
                }
                break;
        }
        return '// Write your code here';
    }
    
    // Start the timer
    function startTimer() {
        updateTimerDisplay();
        
        timerInterval = setInterval(() => {
            timeLeft--;
            updateTimerDisplay();
            
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                autoSubmit();
            }
        }, 1000);
    }
    
    // Update timer display
    function updateTimerDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerElement.textContent = `Time Left: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // Change color when time is running out
        if (timeLeft < 300) { // 5 minutes
            timerElement.style.backgroundColor = '#e74c3c';
        }
    }
    
    // Setup event listeners
    function setupEventListeners() {
        runBtn.addEventListener('click', runCode);
        submitBtn.addEventListener('click', submitCode);
        acknowledgeBtn.addEventListener('click', hideWarning);
        
        // Update code when language changes
        document.getElementById('language').addEventListener('change', function() {
            if (currentQuestion) {
                codeEditor.value = getStarterCode(this.value, currentQuestion.id);
            }
        });
    }
    
    // Run code against test cases
    function runCode() {
        if (!currentQuestion) return;
        
        const code = codeEditor.value;
        const language = document.getElementById('language').value;
        
        // In a real application, this would call the backend API
        // For this example, we'll simulate the response
        simulateRunCode(code, language, currentQuestion.id);
    }
    
    // Simulate running code (replace with actual API call)
    function simulateRunCode(code, language, questionId) {
        testResults.innerHTML = '';
        
        const question = questions.find(q => q.id === questionId);
        if (!question) return;
        
        question.test_cases.forEach((testCase, index) => {
            // This is a simulation - in a real application, this would be done on the backend
            const resultDiv = document.createElement('div');
            resultDiv.classList.add('test-result');
            
            // Simulate random results for demonstration
            const passed = Math.random() > 0.5;
            
            if (passed) {
                resultDiv.classList.add('test-passed');
                resultDiv.innerHTML = `
                    <strong>Test Case ${index + 1}: PASSED</strong>
                    <div>Input: ${testCase.input}</div>
                    <div>Expected Output: ${testCase.output}</div>
                    <div>Your Output: ${testCase.output}</div>
                `;
            } else {
                resultDiv.classList.add('test-failed');
                resultDiv.innerHTML = `
                    <strong>Test Case ${index + 1}: FAILED</strong>
                    <div>Input: ${testCase.input}</div>
                    <div>Expected Output: ${testCase.output}</div>
                    <div>Your Output: ${testCase.output === '[0, 1]' ? '[1, 0]' : 'wrong output'}</div>
                `;
            }
            
            testResults.appendChild(resultDiv);
        });
    }
    
    // Submit code for final evaluation
    function submitCode() {
        if (isSubmitted) return;
        
        // Show confirmation dialog
        const confirmed = confirm("Are you sure you want to submit? This will end your assessment.");
        if (confirmed) {
            completeAssessment();
        }
    }
    
    // Auto-submit when time runs out
    function autoSubmit() {
        if (isSubmitted) return;
        alert("Time's up! Your code has been automatically submitted.");
        completeAssessment();
    }
    
    // Complete the assessment
    function completeAssessment() {
        isSubmitted = true;
        clearInterval(timerInterval);
        
        // Disable buttons and editor
        runBtn.disabled = true;
        submitBtn.disabled = true;
        codeEditor.disabled = true;
        
        // Show final results
        testResults.innerHTML = `
            <div class="test-result test-passed">
                <strong>Assessment Submitted Successfully!</strong>
                <p>Thank you for completing the coding assessment.</p>
            </div>
        `;
    }
    
    // Setup tab change detection
    function setupTabChangeDetection() {
        let hidden, visibilityChange;
        
        if (typeof document.hidden !== "undefined") {
            hidden = "hidden";
            visibilityChange = "visibilitychange";
        } else if (typeof document.msHidden !== "undefined") {
            hidden = "msHidden";
            visibilityChange = "msvisibilitychange";
        } else if (typeof document.webkitHidden !== "undefined") {
            hidden = "webkitHidden";
            visibilityChange = "webkitvisibilitychange";
        }
        
        document.addEventListener(visibilityChange, handleVisibilityChange, false);
        
        // Also handle window blur (tab switching)
        window.addEventListener('blur', handleTabSwitch);
    }
    
    // Handle visibility change
    function handleVisibilityChange() {
        if (document.hidden && !isSubmitted) {
            handleTabSwitch();
        }
    }
    
    // Handle tab switch
    function handleTabSwitch() {
        if (isSubmitted) return;
        
        warningCounter++;
        warningCount.textContent = warningCounter;
        
        if (warningCounter <= 3) {
            showWarning();
        } else {
            autoSubmit();
        }
    }
    
    // Show warning modal
    function showWarning() {
        warningModal.classList.remove('hidden');
    }
    
    // Hide warning modal
    function hideWarning() {
        warningModal.classList.add('hidden');
    }
    
    // Initialize the application
    init();
});