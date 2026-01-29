const socket = io();
const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');

let currentUser = null;

// Initialize chat
document.addEventListener('DOMContentLoaded', () => {
    // Get user info from localStorage or API
    const token = localStorage.getItem('token');
    if (token) {
        fetchUserInfo(token);
    }
});

function fetchUserInfo(token) {
    fetch('/api/auth/me', {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
    .then(response => response.json())
    .then(data => {
        currentUser = data.user;
        socket.emit('join-room', currentUser.id);
    })
    .catch(error => console.error('Error fetching user info:', error));
}

// Send message
function sendMessage() {
    const message = messageInput.value.trim();
    if (!message) return;

    // Add user message to chat
    addMessageToChat(message, 'user');
    
    // Send to bot
    socket.emit('bot-query', {
        userId: currentUser?.id,
        query: message
    });

    messageInput.value = '';
}

// Add message to chat UI
function addMessageToChat(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.innerHTML = `<p>${message}</p>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Socket event listeners
socket.on('bot-response', (data) => {
    addMessageToChat(data.message, 'bot');
});

socket.on('receive-message', (data) => {
    addMessageToChat(data.message, 'bot');
});

// Event listeners
sendButton.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Quick action buttons
function bookAppointment() {
    addMessageToChat('I want to book an appointment', 'user');
    socket.emit('bot-query', {
        userId: currentUser?.id,
        query: 'book appointment'
    });
}

function findDoctor() {
    addMessageToChat('I need to find a doctor', 'user');
    socket.emit('bot-query', {
        userId: currentUser?.id,
        query: 'find doctor'
    });
}

function checkBilling() {
    addMessageToChat('I want to check my billing', 'user');
    socket.emit('bot-query', {
        userId: currentUser?.id,
        query: 'billing information'
    });
}