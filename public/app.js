// Socket.io connection
const socket = io();

// DOM Elements
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const messagesContainer = document.getElementById('messages');

// Generate random user ID
const userId = Math.random().toString(36).substring(2, 15);
const userName = `User_${userId.substring(0, 5)}`;

// Send message function
function sendMessage() {
  const message = messageInput.value.trim();
  
  if (message === '') return;
  
  // Emit message to server
  socket.emit('send_message', {
    user: userName,
    message: message,
    timestamp: new Date()
  });
  
  // Clear input
  messageInput.value = '';
  messageInput.focus();
}

// Listen for incoming messages
socket.on('receive_message', (data) => {
  addMessageToChat(data.user, data.message, data.user === userName);
});

// Add message to chat display
function addMessageToChat(user, message, isUserMessage) {
  const messageEl = document.createElement('div');
  messageEl.className = `message ${isUserMessage ? 'user' : 'other'}`;
  
  const p = document.createElement('p');
  p.textContent = message;
  
  messageEl.appendChild(p);
  messagesContainer.appendChild(messageEl);
  
  // Auto scroll to bottom
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Event listeners
sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});

// Socket connection feedback
socket.on('connect', () => {
  console.log('Connected to server');
  addSystemMessage(`${userName} hat den Chat betreten ✓`);
});

socket.on('disconnect', () => {
  console.log('Disconnected from server');
  addSystemMessage('Verbindung getrennt ✗');
});

// Add system message
function addSystemMessage(message) {
  const messageEl = document.createElement('div');
  messageEl.className = 'message system';
  
  const p = document.createElement('p');
  p.textContent = message;
  
  messageEl.appendChild(p);
  messagesContainer.appendChild(messageEl);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}
