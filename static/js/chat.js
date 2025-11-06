// Chat functionality for ECO-FROGS AI Assistant

document.addEventListener('DOMContentLoaded', function() {
    const chatInput = document.getElementById('chatInput');
    const sendButton = document.getElementById('sendButton');
    const chatMessages = document.getElementById('chatMessages');

    if (!chatInput || !sendButton || !chatMessages) {
        console.warn('Chat elements not found on this page');
        return;
    }

    let isLoading = false;

    // Send message function
    async function sendMessage() {
        const message = chatInput.value.trim();

        if (!message || isLoading) {
            return;
        }

        // Add user message to chat
        addMessageToChat(message, 'user');

        // Clear input and disable button
        chatInput.value = '';
        setLoadingState(true);

        try {
            // Send message to Flask backend
            const response = await fetch('/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: message })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            if (data.error) {
                throw new Error(data.error);
            }

            // Add bot response to chat
            addMessageToChat(data.response, 'bot');

        } catch (error) {
            console.error('Error sending message:', error);
            addMessageToChat(
                "I'm sorry, I'm having trouble responding right now. Please try again later. If you provided your OpenAI API key, please check if it's correct.",
                'bot'
            );
            showNotification('Error sending message. Please try again.', 'error');
        } finally {
            setLoadingState(false);
            chatInput.focus();
        }
    }

    // Add message to chat display
    function addMessageToChat(message, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        messageContent.innerHTML = formatResponseText(message);

        messageDiv.appendChild(messageContent);
        chatMessages.appendChild(messageDiv);

        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Add animation
        messageContent.style.opacity = '0';
        messageContent.style.transform = 'translateY(10px)';

        setTimeout(() => {
            messageContent.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            messageContent.style.opacity = '1';
            messageContent.style.transform = 'translateY(0)';
        }, 50);
    }

    // Set loading state
    function setLoadingState(loading) {
        isLoading = loading;
        sendButton.disabled = loading;
        sendButton.textContent = loading ? 'Sending...' : 'Send';
        chatInput.disabled = loading;

        if (loading) {
            // Show typing indicator
            showTypingIndicator();
        } else {
            // Remove typing indicator
            removeTypingIndicator();
        }
    }

    // Show typing indicator
    function showTypingIndicator() {
        const existingIndicator = document.querySelector('.typing-indicator');
        if (existingIndicator) {
            return;
        }

        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-indicator';

        const typingContent = document.createElement('div');
        typingContent.className = 'message-content';
        typingContent.innerHTML = `
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;

        typingDiv.appendChild(typingContent);
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Add typing animation styles
        const style = document.createElement('style');
        style.textContent = `
            .typing-dots {
                display: flex;
                gap: 4px;
                align-items: center;
            }
            .typing-dots span {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background-color: rgba(255, 255, 255, 0.6);
                animation: typingPulse 1.4s infinite ease-in-out;
            }
            .typing-dots span:nth-child(1) { animation-delay: -0.32s; }
            .typing-dots span:nth-child(2) { animation-delay: -0.16s; }
            @keyframes typingPulse {
                0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
                40% { transform: scale(1); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    // Remove typing indicator
    function removeTypingIndicator() {
        const indicator = document.querySelector('.typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    // Event listeners
    sendButton.addEventListener('click', sendMessage);

    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Auto-resize chat input
    chatInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 120) + 'px';
    });

    // Welcome message variations
    const welcomeMessages = [
        "Hello! I'm your environmental assistant. Ask me anything about saving the planet, recycling, reducing waste, or protecting our environment! 🌍",
        "Hi there! I'm here to help you learn about environmental conservation. What would you like to know about protecting our planet? 🌱",
        "Welcome! I'm your eco-friendly AI guide. Feel free to ask about sustainability, climate change, or any environmental topic! ♻️"
    ];

    // Replace default welcome message with random one
    setTimeout(() => {
        const welcomeElement = document.querySelector('.bot-message .message-content');
        if (welcomeElement) {
            const randomMessage = welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];
            welcomeElement.innerHTML = formatResponseText(randomMessage);
        }
    }, 100);

    // Focus on chat input when page loads
    chatInput.focus();
});