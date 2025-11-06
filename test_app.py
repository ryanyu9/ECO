#!/usr/bin/env python3
"""
Simple test script for ECO-FROGS Flask application
"""

import sys
import os

# Add the current directory to the Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

def test_app_import():
    """Test if the app can be imported without errors"""
    try:
        from app import app
        print("✓ Flask app imported successfully")
        return True
    except ImportError as e:
        print(f"✗ Import error: {e}")
        return False
    except Exception as e:
        print(f"✗ Error importing app: {e}")
        return False

def test_routes():
    """Test if routes are properly configured"""
    try:
        from app import app

        # Get all routes
        routes = []
        for rule in app.url_map.iter_rules():
            routes.append(f"{rule.methods} {rule.rule}")

        print("\n✓ Available routes:")
        for route in routes:
            print(f"  - {route}")

        return True
    except Exception as e:
        print(f"✗ Error testing routes: {e}")
        return False

def test_quiz_questions():
    """Test if quiz questions are properly configured"""
    try:
        from app import QUIZ_QUESTIONS

        if len(QUIZ_QUESTIONS) == 5:
            print(f"\n✓ Quiz has {len(QUIZ_QUESTIONS)} questions")

            for i, q in enumerate(QUIZ_QUESTIONS):
                if all(key in q for key in ['question', 'options', 'correct', 'explanation']):
                    print(f"  - Question {i+1}: Valid ✓")
                else:
                    print(f"  - Question {i+1}: Missing keys ✗")
                    return False
            return True
        else:
            print(f"✗ Expected 5 quiz questions, found {len(QUIZ_QUESTIONS)}")
            return False

    except Exception as e:
        print(f"✗ Error testing quiz questions: {e}")
        return False

def test_avatar_images():
    """Test if avatar images exist"""
    try:
        from app import AVATAR_IMAGES
        import os

        missing_images = []
        for image in AVATAR_IMAGES:
            image_path = os.path.join('static', 'images', image)
            if not os.path.exists(image_path):
                missing_images.append(image)

        if not missing_images:
            print(f"\n✓ All {len(AVATAR_IMAGES)} avatar images found")
            return True
        else:
            print(f"\n✗ Missing avatar images: {missing_images}")
            return False

    except Exception as e:
        print(f"✗ Error testing avatar images: {e}")
        return False

def main():
    """Run all tests"""
    print("ECO-FROGS Flask Application Test")
    print("=" * 40)

    tests = [
        ("App Import", test_app_import),
        ("Routes Configuration", test_routes),
        ("Quiz Questions", test_quiz_questions),
        ("Avatar Images", test_avatar_images),
    ]

    passed = 0
    total = len(tests)

    for test_name, test_func in tests:
        print(f"\nTesting: {test_name}")
        if test_func():
            passed += 1

    print("\n" + "=" * 40)
    print(f"Test Results: {passed}/{total} tests passed")

    if passed == total:
        print("🎉 All tests passed! The application is ready to run.")
        print("\nTo start the application:")
        print("1. cd ECO")
        print("2. python app.py")
        print("3. Open http://localhost:5000 in your browser")
    else:
        print(f"❌ {total - passed} test(s) failed. Please check the errors above.")

    return passed == total

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)