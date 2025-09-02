# backend/server.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import subprocess
import os
import tempfile
import json

app = Flask(__name__)
CORS(app)

# Load questions
with open('questions.json', 'r') as f:
    questions = json.load(f)

@app.route('/api/questions', methods=['GET'])
def get_questions():
    return jsonify(questions)

@app.route('/api/run', methods=['POST'])
def run_code():
    data = request.json
    code = data.get('code', '')
    language = data.get('language', 'python')
    question_id = data.get('question_id', 0)
    
    # Get test cases for the question
    question = next((q for q in questions if q['id'] == question_id), None)
    if not question:
        return jsonify({'error': 'Question not found'}), 404
    
    test_cases = question['test_cases']
    
    # Create temporary file based on language
    if language == 'python':
        return run_python_code(code, test_cases)
    elif language == 'java':
        return run_java_code(code, test_cases)
    elif language == 'cpp':
        return run_cpp_code(code, test_cases)
    elif language == 'c':
        return run_c_code(code, test_cases)
    else:
        return jsonify({'error': 'Unsupported language'}), 400

def run_python_code(code, test_cases):
    results = []
    
    for i, test_case in enumerate(test_cases):
        input_data = test_case['input']
        expected_output = test_case['output']
        
        try:
            # Create a temporary Python file
            with tempfile.NamedTemporaryFile(mode='w', suffix='.py', delete=False) as f:
                f.write(code)
                f.write(f"\n\n# Test code\nprint({input_data})")
                temp_file = f.name
            
            # Execute the Python file
            process = subprocess.run(
                ['python', temp_file],
                capture_output=True,
                text=True,
                timeout=5
            )
            
            # Clean up
            os.unlink(temp_file)
            
            # Get output
            actual_output = process.stdout.strip()
            error = process.stderr
            
            if error:
                results.append({
                    'test_case': i+1,
                    'input': input_data,
                    'expected': expected_output,
                    'actual': f"Error: {error}",
                    'passed': False
                })
            else:
                passed = (actual_output == expected_output)
                results.append({
                    'test_case': i+1,
                    'input': input_data,
                    'expected': expected_output,
                    'actual': actual_output,
                    'passed': passed
                })
                
        except subprocess.TimeoutExpired:
            results.append({
                'test_case': i+1,
                'input': input_data,
                'expected': expected_output,
                'actual': "Timeout: Code took too long to execute",
                'passed': False
            })
        except Exception as e:
            results.append({
                'test_case': i+1,
                'input': input_data,
                'expected': expected_output,
                'actual': f"Error: {str(e)}",
                'passed': False
            })
    
    return jsonify({'results': results})

# Similar functions for Java, C++, and C would be implemented here
# For brevity, I'm showing only Python implementation

if __name__ == '__main__':
    app.run(debug=True, port=5000)