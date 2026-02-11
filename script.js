let conversationHistory = [];

function toggleMenu() {
  const menu = document.getElementById('menu');
  menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

function newConversation() {
  conversationHistory = [];
  document.getElementById('chat-box').innerHTML = '';
}

function addFeature() {
  alert('ميزات جديدة يمكن إضافتها قريباً!');
}

function clearChat() {
  document.getElementById('chat-box').innerHTML = '';
  conversationHistory = [];
}

async function sendMessage() {
  const userMessage = document.getElementById('user-input').value.trim();
  if (!userMessage) return;

  conversationHistory.push({ role: 'user', content: userMessage });
  document.getElementById('user-input').value = '';

  const chatBox = document.getElementById('chat-box');
  chatBox.innerHTML += `<div class="message user-message">${userMessage}</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;

  const aiResponse = await getAIResponse(userMessage);
  conversationHistory.push({ role: 'assistant', content: aiResponse });

  chatBox.innerHTML += `<div class="message ai-message">${aiResponse}</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function getAIResponse(userMessage) {
  const response = await fetch('https://gemma3.cc/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': 'Mozilla/5.0',
    },
    body: JSON.stringify({
      model: 'gemma-3-27b',
      messages: [...conversationHistory, { role: 'user', content: userMessage }]
    })
  });

  const data = await response.json();
  const aiResponse = data.choices[0].message.content;

  return aiResponse;
}