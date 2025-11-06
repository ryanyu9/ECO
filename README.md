# ECO-FROGS for Good 🐸🌍

A web application dedicated to promoting environmental awareness and education. Built with Flask and featuring an AI-powered chatbot, interactive training materials, and knowledge quizzes.

## Features

- **AI-Powered Chat**: Ask questions about environmental topics and get expert guidance (requires OpenAI API key)
- **Training Materials**: Comprehensive learning modules covering climate change, recycling, energy conservation, and sustainable living
- **Interactive Quiz**: Test your environmental knowledge with 5 multiple-choice questions and get detailed feedback
- **Random Avatar Display**: Friendly frog avatars that change on each visit
- **Apple-Inspired Design**: Clean, modern interface with smooth animations and responsive design

## Setup Instructions

### Prerequisites

- Python 3.7 or higher
- pip (Python package manager)

### Installation

1. **Clone or navigate to the ECO directory**
   ```bash
   cd ECO
   ```

2. **Create a virtual environment (recommended)**
   ```bash
   python -m venv venv

   # On Windows:
   venv\Scripts\activate

   # On macOS/Linux:
   source venv/bin/activate
   ```

3. **Install required packages**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up your OpenAI API key (optional but recommended for full functionality)**

   Create a `.env` file in the ECO directory:
   ```bash
   echo OPENAI_API_KEY=your-actual-api-key-here > .env
   ```

   Or set it as an environment variable:
   ```bash
   # Windows
   set OPENAI_API_KEY=your-actual-api-key-here

   # macOS/Linux
   export OPENAI_API_KEY=your-actual-api-key-here
   ```

### Running the Application

1. **Start the Flask server**
   ```bash
   python app.py
   ```

2. **Open your web browser** and navigate to:
   ```
   http://localhost:5000
   ```

## File Structure

```
ECO/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── README.md             # This file
├── .env                  # Environment variables (create this)
├── templates/
│   ├── base.html         # Base template
│   ├── index.html        # Home page
│   ├── training.html     # Training materials page
│   └── quiz.html         # Quiz page
├── static/
│   ├── css/
│   │   └── style.css     # Main stylesheet
│   ├── js/
│   │   ├── main.js       # Common JavaScript functions
│   │   ├── chat.js       # Chat functionality
│   │   └── quiz.js       # Quiz functionality
│   └── images/
│       ├── blue frog.png
│       ├── green frog.png
│       ├── red frog.png
│       └── yellow frog.png
```

## Usage

### AI Chat Assistant
- Type environmental questions in the chat box
- Get personalized advice on topics like recycling, energy saving, and sustainability
- The AI works best when you provide your OpenAI API key

### Training Materials
- Navigate to the Training section to access comprehensive learning modules
- Topics include climate change, waste reduction, energy conservation, water conservation, and sustainable living
- Each module contains practical tips you can implement immediately

### Knowledge Quiz
- Take the interactive quiz to test your environmental knowledge
- Answer 5 multiple-choice questions covering various environmental topics
- Get instant feedback with explanations for each answer
- Receive a percentage score and personalized performance message

## Configuration

### OpenAI API Integration
The application is designed to work with OpenAI's API for the chat functionality. Without an API key, the chat will still work but will provide pre-written environmental responses.

To get an OpenAI API key:
1. Visit [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Create an account or log in
3. Generate a new API key
4. Add it to your `.env` file or environment variables

### Avatar Images
The application randomly displays frog avatars from the `static/images/` directory. The avatar images are automatically copied from your specified directory during setup.

## Customization

### Adding Quiz Questions
Edit the `QUIZ_QUESTIONS` list in `app.py` to add new questions:

```python
{
    "question": "Your question here?",
    "options": ["A) Option 1", "B) Option 2", "C) Option 3", "D) Option 4"],
    "correct": 2,  # Index of correct answer (0-3)
    "explanation": "Explanation of why this answer is correct."
}
```

### Modifying Training Content
Edit the training modules in `templates/training.html` to add or modify educational content.

### Styling Changes
Modify `static/css/style.css` to customize the appearance. The current design follows Apple's design principles with clean typography, subtle shadows, and smooth animations.

## Troubleshooting

### Common Issues

1. **Module not found errors**: Make sure you've activated your virtual environment and installed all requirements
2. **Chat not working**: Verify your OpenAI API key is correctly set
3. **Images not displaying**: Check that avatar images are in the `static/images/` directory
4. **Port already in use**: Change the port in `app.py` by modifying `app.run(debug=True, port=5001)`

### Getting Help

If you encounter issues:
1. Check that all files are in the correct locations
2. Verify your Python version is 3.7+
3. Ensure all dependencies are installed
4. Check the browser console for JavaScript errors

## Contributing

This is an educational project focused on environmental awareness. Feel free to:
- Add more quiz questions
- Expand training materials
- Improve the user interface
- Add new environmental topics

## License

This project is created for educational purposes to promote environmental awareness and sustainability.