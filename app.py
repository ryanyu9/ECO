from flask import Flask, render_template, request, jsonify
import os
import random
import json

# Try to import openai, but don't fail if it's not available
try:
    import openai
    OPENAI_AVAILABLE = True
    # OpenAI API configuration (placeholder - user will provide actual key)
    openai.api_key = os.getenv('OPENAI_API_KEY', 'your-openai-api-key-here')
except ImportError:
    OPENAI_AVAILABLE = False
    print("OpenAI package not installed. Chat will use fallback responses.")

app = Flask(__name__)

# Avatar images configuration
AVATAR_IMAGES = ['blue frog.png', 'yellow frog.png', 'green frog.png', 'red frog.png']
AVATAR_PATH = r"C:\Users\lei.yu\OneDrive - Regeneron Pharmaceuticals, Inc\Documents\My documents\Innovation\AI\claude code\pic"

# Quiz questions data
QUIZ_QUESTIONS = [
    {
        "question": "What percentage of plastic waste is actually recycled globally?",
        "options": ["A) 50%", "B) 25%", "C) 9%", "D) 75%"],
        "correct": 2,
        "explanation": "Only about 9% of all plastic waste is recycled globally, highlighting the need for better waste reduction."
    },
    {
        "question": "Which activity contributes most to carbon emissions?",
        "options": ["A) Transportation", "B) Energy production", "C) Agriculture", "D) Deforestation"],
        "correct": 1,
        "explanation": "Energy production, particularly from fossil fuels, is the largest contributor to global carbon emissions."
    },
    {
        "question": "How much energy can you save by switching to LED light bulbs?",
        "options": ["A) 25%", "B) 50%", "C) 75%", "D) 90%"],
        "correct": 2,
        "explanation": "LED bulbs use about 75% less energy than traditional incandescent bulbs."
    },
    {
        "question": "What is the most effective way to reduce your carbon footprint?",
        "options": ["A) Recycling more", "B) Using renewable energy", "C) Reducing meat consumption", "D) Walking instead of driving"],
        "correct": 1,
        "explanation": "Switching to renewable energy sources has the most significant impact on reducing personal carbon footprint."
    },
    {
        "question": "How long does it take for a plastic bottle to decompose?",
        "options": ["A) 50 years", "B) 100 years", "C) 450 years", "D) 1000 years"],
        "correct": 2,
        "explanation": "A plastic bottle can take up to 450 years to decompose, emphasizing the importance of recycling and reducing plastic use."
    }
]

@app.route('/')
def index():
    # Select random avatar
    random_avatar = random.choice(AVATAR_IMAGES)
    return render_template('index.html', avatar=random_avatar)

@app.route('/chat', methods=['POST'])
def chat():
    try:
        user_message = request.json.get('message', '')

        # Check if OpenAI is available and properly configured
        if not OPENAI_AVAILABLE or (OPENAI_AVAILABLE and openai.api_key == 'your-openai-api-key-here'):
            # Use fallback environmental response
            response = generate_environmental_response(user_message)
        else:
            # Actual OpenAI API call
            response = openai.ChatCompletion.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are an environmental expert helping people learn how to save the planet, reduce waste, and protect the environment. Provide helpful, actionable advice."},
                    {"role": "user", "content": user_message}
                ]
            )
            response = response.choices[0].message.content

        return jsonify({'response': response})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/training')
def training():
    # Select random avatar for consistency with other pages
    random_avatar = random.choice(AVATAR_IMAGES)
    return render_template('training.html', avatar=random_avatar)

@app.route('/quiz')
def quiz():
    # Select random avatar for consistency with other pages
    random_avatar = random.choice(AVATAR_IMAGES)
    return render_template('quiz.html', avatar=random_avatar)

@app.route('/api/quiz/questions')
def get_quiz_questions():
    # Return questions without correct answers
    questions = []
    for i, q in enumerate(QUIZ_QUESTIONS):
        questions.append({
            'id': i,
            'question': q['question'],
            'options': q['options']
        })
    return jsonify(questions)

@app.route('/debug')
def debug_quiz():
    return render_template('debug_quiz.html')

@app.route('/api/quiz/submit', methods=['POST'])
def submit_quiz():
    user_answers = request.json.get('answers', {})
    score = 0
    total_questions = len(QUIZ_QUESTIONS)
    results = []

    for i, question in enumerate(QUIZ_QUESTIONS):
        user_answer = user_answers.get(str(i))
        is_correct = user_answer == question['correct']
        if is_correct:
            score += 1

        results.append({
            'question': question['question'],
            'correct_answer': question['options'][question['correct']],
            'user_answer': question['options'][user_answer] if user_answer is not None else 'Not answered',
            'is_correct': is_correct,
            'explanation': question['explanation']
        })

    percentage = int((score / total_questions) * 100)

    return jsonify({
        'score': score,
        'total': total_questions,
        'percentage': percentage,
        'results': results
    })

def generate_environmental_response(message):
    """Generate environmental responses for demo purposes when OpenAI API key is not provided"""
    message_lower = message.lower()

    if any(word in message_lower for word in ['recycle', 'recycling']):
        return "Recycling is crucial! Remember the 3 R's: Reduce, Reuse, Recycle. Start by reducing consumption, then reuse items when possible, and finally recycle properly. Check your local recycling guidelines as they vary by location."

    elif any(word in message_lower for word in ['plastic', 'waste']):
        return "Plastic waste is a major environmental concern. You can help by: using reusable bags and water bottles, avoiding single-use plastics, choosing products with minimal packaging, and properly recycling plastic items according to local guidelines."

    elif any(word in message_lower for word in ['energy', 'electricity']):
        return "Save energy by: switching to LED bulbs (75% less energy), unplugging devices when not in use, using programmable thermostats, choosing energy-efficient appliances, and considering renewable energy sources like solar panels."

    elif any(word in message_lower for word in ['water', 'conservation']):
        return "Water conservation tips: fix leaks promptly, take shorter showers, use water-efficient fixtures, collect rainwater for gardening, run dishwashers and washing machines with full loads, and choose drought-resistant plants for landscaping."

    elif any(word in message_lower for word in ['carbon', 'emissions', 'footprint']):
        return "Reduce your carbon footprint by: using public transportation or biking, eating less meat, supporting renewable energy, buying local products, reducing air travel, and making your home more energy-efficient with proper insulation."

    else:
        return "Great question about environmental protection! There are many ways to help save our planet: reduce consumption, recycle properly, conserve energy and water, use sustainable transportation, support eco-friendly products, and spread awareness. What specific area would you like to know more about?"

if __name__ == '__main__':
    app.run(debug=True)