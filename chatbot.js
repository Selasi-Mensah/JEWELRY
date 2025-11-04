async function sendMessage() {
  const input = document.getElementById('user-input').value;
  const chatWindow = document.getElementById('chat-window');

  chatWindow.innerHTML += `<p><strong>You:</strong> ${input}</p>`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_OPENAI_API_KEY',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: input }]
    })
  });

  const data = await response.json();
  const reply = data.choices[0].message.content;

  chatWindow.innerHTML += `<p><strong>Bot:</strong> ${reply}</p>`;
  document.getElementById('user-input').value = '';
}