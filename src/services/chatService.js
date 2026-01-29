const { ChatMessage } = require('../models');

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join-room', (userId) => {
      socket.join(userId);
    });

    socket.on('send-message', async (data) => {
      try {
        const { sender, receiver, message, messageType = 'text' } = data;
        
        const chatMessage = new ChatMessage({
          sender,
          receiver,
          message,
          messageType
        });
        
        await chatMessage.save();
        await chatMessage.populate('sender receiver');
        
        // Send to receiver if online
        if (receiver) {
          io.to(receiver).emit('receive-message', chatMessage);
        }
        
        // Send back to sender for confirmation
        socket.emit('message-sent', chatMessage);
        
      } catch (error) {
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    socket.on('bot-query', async (data) => {
      try {
        const { userId, query } = data;
        
        // Simple bot responses (can be enhanced with AI)
        const botResponse = generateBotResponse(query);
        
        const chatMessage = new ChatMessage({
          sender: 'bot',
          receiver: userId,
          message: botResponse,
          messageType: 'bot-response'
        });
        
        await chatMessage.save();
        
        socket.emit('bot-response', chatMessage);
        
      } catch (error) {
        socket.emit('error', { message: 'Bot service unavailable' });
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

function generateBotResponse(query) {
  const responses = {
    'appointment': 'To book an appointment, please visit our appointments section or call our helpline.',
    'doctor': 'You can find our doctors and their specializations in the doctors section.',
    'billing': 'For billing inquiries, please check your billing dashboard or contact our billing department.',
    'emergency': 'For medical emergencies, please call 911 or visit our emergency department immediately.',
    'default': 'Thank you for your query. Our staff will assist you shortly. You can also browse our services for more information.'
  };
  
  const lowerQuery = query.toLowerCase();
  
  for (const [key, response] of Object.entries(responses)) {
    if (lowerQuery.includes(key)) {
      return response;
    }
  }
  
  return responses.default;
}