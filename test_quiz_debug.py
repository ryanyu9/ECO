#!/usr/bin/env python3
"""
Debug script to test the quiz API endpoints
"""

import json
from app import app

def test_quiz_questions():
    """Test the quiz questions endpoint"""
    with app.test_client() as client:
        print("Testing /api/quiz/questions endpoint...")
        response = client.get('/api/quiz/questions')
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.get_json()}")
        print("-" * 50)

def test_quiz_submission():
    """Test the quiz submission endpoint"""
    with app.test_client() as client:
        print("Testing /api/quiz/submit endpoint...")

        # Test data - all questions answered with index 1
        test_answers = {"0": 1, "1": 1, "2": 1, "3": 1, "4": 1}

        response = client.post('/api/quiz/submit',
                              data=json.dumps({'answers': test_answers}),
                              content_type='application/json')

        print(f"Status Code: {response.status_code}")
        result = response.get_json()
        print(f"Response: {json.dumps(result, indent=2)}")
        print("-" * 50)

if __name__ == "__main__":
    print("Starting Quiz API Debug Tests...")
    print("=" * 50)

    test_quiz_questions()
    test_quiz_submission()

    print("Debug tests completed!")