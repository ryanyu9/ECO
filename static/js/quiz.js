// Quiz functionality for ECO-FROGS Environmental Knowledge Quiz

document.addEventListener('DOMContentLoaded', function() {
    const questionContainer = document.getElementById('questionContainer');
    const prevButton = document.getElementById('prevButton');
    const nextButton = document.getElementById('nextButton');
    const submitButton = document.getElementById('submitButton');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const quizResults = document.getElementById('quizResults');
    const retakeButton = document.getElementById('retakeButton');

    if (!questionContainer) {
        console.warn('Quiz elements not found on this page');
        return;
    }

    let questions = [];
    let currentQuestionIndex = 0;
    let userAnswers = {};

    // Initialize quiz
    async function initQuiz() {
        try {
            const response = await fetch('/api/quiz/questions');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            questions = await response.json();
            if (questions.length === 0) {
                throw new Error('No questions available');
            }

            currentQuestionIndex = 0;
            userAnswers = {};
            displayQuestion();
            updateProgress();
            updateNavigation();

            // Show quiz container, hide results
            document.querySelector('.quiz-container').style.display = 'block';
            quizResults.style.display = 'none';

        } catch (error) {
            console.error('Error loading quiz:', error);
            questionContainer.innerHTML = `
                <div class="error-message">
                    <h3>Error Loading Quiz</h3>
                    <p>Sorry, we couldn't load the quiz questions. Please refresh the page and try again.</p>
                    <button onclick="location.reload()" class="action-button">Refresh Page</button>
                </div>
            `;
        }
    }

    // Display current question
    function displayQuestion() {
        if (!questions[currentQuestionIndex]) {
            console.error('Question not found at index:', currentQuestionIndex);
            return;
        }

        const question = questions[currentQuestionIndex];
        const userAnswer = userAnswers[currentQuestionIndex];

        questionContainer.innerHTML = `
            <div class="question-text">${question.question}</div>
            <div class="options-container">
                ${question.options.map((option, index) => `
                    <button class="option ${userAnswer === index ? 'selected' : ''}"
                            onclick="selectOption(${index})"
                            data-option="${index}">
                        ${option}
                    </button>
                `).join('')}
            </div>
        `;
    }

    // Select an option
    window.selectOption = function(optionIndex) {
        // Remove previous selection
        document.querySelectorAll('.option').forEach(opt => {
            opt.classList.remove('selected');
        });

        // Add selection to clicked option
        const selectedOption = document.querySelector(`[data-option="${optionIndex}"]`);
        if (selectedOption) {
            selectedOption.classList.add('selected');
        }

        // Store user answer
        userAnswers[currentQuestionIndex] = optionIndex;

        // Update navigation
        updateNavigation();

        // Add subtle animation
        selectedOption.style.transform = 'scale(0.98)';
        setTimeout(() => {
            selectedOption.style.transform = 'scale(1)';
        }, 100);
    };

    // Update progress bar and text
    function updateProgress() {
        const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    }

    // Update navigation buttons
    function updateNavigation() {
        prevButton.disabled = currentQuestionIndex === 0;

        const isLastQuestion = currentQuestionIndex === questions.length - 1;
        const hasAnsweredCurrent = userAnswers.hasOwnProperty(currentQuestionIndex);

        if (isLastQuestion) {
            nextButton.style.display = 'none';
            submitButton.style.display = hasAnsweredCurrent ? 'inline-block' : 'none';
        } else {
            nextButton.style.display = 'inline-block';
            nextButton.disabled = !hasAnsweredCurrent;
            submitButton.style.display = 'none';
        }
    }

    // Navigate to previous question
    function prevQuestion() {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            displayQuestion();
            updateProgress();
            updateNavigation();
        }
    }

    // Navigate to next question
    function nextQuestion() {
        if (currentQuestionIndex < questions.length - 1 && userAnswers.hasOwnProperty(currentQuestionIndex)) {
            currentQuestionIndex++;
            displayQuestion();
            updateProgress();
            updateNavigation();
        }
    }

    // Submit quiz
    async function submitQuiz() {
        // Check if all questions are answered
        const unansweredQuestions = [];
        for (let i = 0; i < questions.length; i++) {
            if (!userAnswers.hasOwnProperty(i)) {
                unansweredQuestions.push(i + 1);
            }
        }

        if (unansweredQuestions.length > 0) {
            showNotification(
                `Please answer all questions. Missing: Question ${unansweredQuestions.join(', ')}`,
                'error'
            );
            return;
        }

        try {
            const response = await fetch('/api/quiz/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ answers: userAnswers })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const results = await response.json();
            displayResults(results);

        } catch (error) {
            console.error('Error submitting quiz:', error);
            showNotification('Error submitting quiz. Please try again.', 'error');
        }
    }

    // Display quiz results
    function displayResults(results) {
        console.log('=== DISPLAYRESULTS FUNCTION CALLED ===');
        console.log('Results data received:', JSON.stringify(results, null, 2));

        // Hide quiz container and show results
        const quizContainer = document.querySelector('.quiz-container');
        console.log('Quiz container found:', !!quizContainer);
        if (quizContainer) {
            console.log('Hiding quiz container...');
            quizContainer.style.display = 'none';
            console.log('Quiz container hidden. Display style:', quizContainer.style.display);
        }

        // Ensure results section is visible
        console.log('quizResults element:', quizResults);
        console.log('quizResults exists:', !!quizResults);

        if (quizResults) {
            console.log('=== SETTING QUIZ RESULTS VISIBILITY ===');
            console.log('Initial quizResults styles:', {
                display: getComputedStyle(quizResults).display,
                visibility: getComputedStyle(quizResults).visibility,
                opacity: getComputedStyle(quizResults).opacity,
                position: getComputedStyle(quizResults).position,
                zIndex: getComputedStyle(quizResults).zIndex
            });

            // Set inline styles
            quizResults.style.display = 'block';
            quizResults.style.visibility = 'visible';
            quizResults.style.opacity = '1';
            quizResults.style.position = 'relative';
            quizResults.style.zIndex = '1000';

            // Add CSS class
            quizResults.classList.add('quiz-results-visible');
            console.log('CSS classes after adding:', quizResults.className);

            // Force reflow to ensure styles are applied
            console.log('Forcing reflow...');
            void quizResults.offsetHeight;
            console.log('Reflow completed');

            // Check computed styles after changes
            const computedStyles = getComputedStyle(quizResults);
            console.log('Final computed styles:', {
                display: computedStyles.display,
                visibility: computedStyles.visibility,
                opacity: computedStyles.opacity,
                position: computedStyles.position,
                zIndex: computedStyles.zIndex,
                width: computedStyles.width,
                height: computedStyles.height
            });

            console.log('Inline styles after setting:', {
                display: quizResults.style.display,
                visibility: quizResults.style.visibility,
                opacity: quizResults.style.opacity,
                position: quizResults.style.position,
                zIndex: quizResults.style.zIndex
            });

            // Check if element is visible in viewport
            const rect = quizResults.getBoundingClientRect();
            console.log('Element bounding rect:', rect);
            console.log('Element is visible in viewport:', rect.width > 0 && rect.height > 0);

            console.log('=== QUIZ RESULTS SHOULD NOW BE VISIBLE ===');

            // BRUTE FORCE: Try to make element visible with JavaScript
            console.log('=== BRUTE FORCE VISIBILITY ===');
            quizResults.style.cssText = `
                display: block !important;
                visibility: visible !important;
                opacity: 1 !important;
                position: relative !important;
                z-index: 10000 !important;
                width: 100% !important;
                height: auto !important;
                min-height: 500px !important;
                background: red !important;
                border: 5px solid green !important;
                margin-top: 50px !important;
                margin-bottom: 50px !important;
            `;

            // Double check after brute force
            setTimeout(() => {
                const finalRect = quizResults.getBoundingClientRect();
                console.log('AFTER BRUTE FORCE - Element bounding rect:', finalRect);
                console.log('AFTER BRUTE FORCE - Element is visible:', finalRect.width > 0 && finalRect.height > 0);

                // Scroll to element
                quizResults.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center',
                    inline: 'center'
                });

                console.log('Scrolled to element');
            }, 100);
        } else {
            console.error('CRITICAL ERROR: Quiz results element not found!');
            console.log('All elements with id quizResults:', document.querySelectorAll('#quizResults'));
            console.log('All elements with class quiz-results:', document.querySelectorAll('.quiz-results'));
            return;
        }

        // Update score display
        console.log('=== UPDATING SCORE DISPLAY ELEMENTS ===');
        const scorePercentage = document.getElementById('scorePercentage');
        const scoreText = document.getElementById('scoreText');
        const scoreCircle = document.getElementById('scoreCircle');
        const performanceMessage = document.getElementById('performanceMessage');

        console.log('Score elements found:', {
            scorePercentage: !!scorePercentage,
            scoreText: !!scoreText,
            scoreCircle: !!scoreCircle,
            performanceMessage: !!performanceMessage
        });

        // Check if all required elements exist
        if (!scorePercentage || !scoreText || !scoreCircle || !performanceMessage) {
            console.error('CRITICAL ERROR: Missing score display elements:', {
                scorePercentage: !!scorePercentage,
                scoreText: !!scoreText,
                scoreCircle: !!scoreCircle,
                performanceMessage: !!performanceMessage
            });
            console.log('Searching for missing elements in DOM...');
            console.log('scorePercentage elements:', document.querySelectorAll('#scorePercentage'));
            console.log('scoreText elements:', document.querySelectorAll('#scoreText'));
            console.log('scoreCircle elements:', document.querySelectorAll('#scoreCircle'));
            console.log('performanceMessage elements:', document.querySelectorAll('#performanceMessage'));
            return;
        }

        console.log('All score elements found, updating values...');

        console.log('Setting scorePercentage to:', `${results.percentage}%`);
        scorePercentage.textContent = `${results.percentage}%`;
        console.log('scorePercentage updated. Current text:', scorePercentage.textContent);

        const scoreTextContent = `You scored ${results.score} out of ${results.total} questions correctly`;
        console.log('Setting scoreText to:', scoreTextContent);
        scoreText.textContent = scoreTextContent;
        console.log('scoreText updated. Current text:', scoreText.textContent);

        // Update score circle (conic gradient)
        const degrees = (results.percentage / 100) * 360;
        scoreCircle.style.background = `conic-gradient(#34d399 ${degrees}deg, #e5e5e7 ${degrees}deg)`;

        // Performance message
        const messages = {
            100: "🎉 Perfect! You're an environmental champion!",
            80: "🌟 Excellent! You have strong environmental knowledge!",
            60: "👍 Good job! You're well on your way to being eco-friendly!",
            40: "📚 Not bad! Keep learning to improve your environmental impact!",
            0: "🌱 Keep learning! Every step towards environmental awareness counts!"
        };

        let message = messages[0]; // Default message
        for (const threshold of [100, 80, 60, 40]) {
            if (results.percentage >= threshold) {
                message = messages[threshold];
                break;
            }
        }
        performanceMessage.textContent = message;

        // Display detailed results
        const detailedResults = document.getElementById('detailedResults');
        if (detailedResults) {
            detailedResults.innerHTML = `
                <h3>Detailed Results</h3>
                ${results.results.map((result, index) => `
                    <div class="result-item ${result.is_correct ? 'correct' : 'incorrect'}">
                        <div class="result-question">
                            <strong>Question ${index + 1}:</strong> ${result.question}
                        </div>
                        <div class="result-answers">
                            <div><strong>Your Answer:</strong> ${result.user_answer}</div>
                            <div><strong>Correct Answer:</strong> ${result.correct_answer}</div>
                        </div>
                        <div class="result-explanation">${result.explanation}</div>
                    </div>
                `).join('')}
            `;
            console.log('Detailed results populated');
        } else {
            console.error('Detailed results element not found!');
        }

        // Scroll to top of results
        quizResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Event listeners
    if (prevButton) prevButton.addEventListener('click', prevQuestion);
    if (nextButton) nextButton.addEventListener('click', nextQuestion);
    if (submitButton) submitButton.addEventListener('click', submitQuiz);

    if (retakeButton) {
        retakeButton.addEventListener('click', function() {
            console.log('Retaking quiz...');
            // Reset display styles
            const quizContainer = document.querySelector('.quiz-container');
            if (quizContainer) {
                quizContainer.style.opacity = '1';
                quizContainer.style.display = 'block';
            }
            if (quizResults) {
                quizResults.style.display = 'none';
            }

            // Reset quiz state
            currentQuestionIndex = 0;
            userAnswers = {};

            initQuiz();

            if (quizContainer) {
                quizContainer.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (document.querySelector('.quiz-container').style.display !== 'none') {
            switch (e.key) {
                case 'ArrowLeft':
                    if (!prevButton.disabled) prevQuestion();
                    break;
                case 'ArrowRight':
                    if (!nextButton.disabled && nextButton.style.display !== 'none') {
                        nextQuestion();
                    } else if (submitButton.style.display !== 'none' && !submitButton.disabled) {
                        submitQuiz();
                    }
                    break;
                case '1':
                case '2':
                case '3':
                case '4':
                    const optionIndex = parseInt(e.key) - 1;
                    if (optionIndex >= 0 && optionIndex < 4) {
                        selectOption(optionIndex);
                    }
                    break;
            }
        }
    });

    // Initialize quiz when page loads
    initQuiz();
});