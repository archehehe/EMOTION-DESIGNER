// Emotion Designer App JavaScript

// Data from the provided JSON
const emotionArtMapping = {
  "happy": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80",
  "sad": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
  "anxious": "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=600&q=80",
  "calm": "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=600&q=80",
  "angry": "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80",
  "excited": "https://images.unsplash.com/photo-1502780402662-acc01917271e?auto=format&fit=crop&w=600&q=80",
  "confused": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=600&q=80",
  "grateful": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80",
  "lonely": "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=600&q=80",
  "stressed": "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=600&q=80"
};

const chatbotResponses = {
  "sad": [
    "I'm sorry you're feeling sad. It's okay to have these feelings. Sometimes talking to someone you trust can help.",
    "I hear that you're going through a tough time. Remember, it's brave to share your feelings.",
    "Feeling sad is part of being human. Would you like to try a simple breathing exercise with me?"
  ],
  "anxious": [
    "Anxiety can be overwhelming. Try focusing on your breathing - inhale for 4, hold for 4, exhale for 4.",
    "I understand you're feeling anxious. Let's ground ourselves - name 5 things you can see around you.",
    "Anxiety is tough, but you're stronger than you think. Take it one moment at a time."
  ],
  "happy": [
    "That's wonderful to hear! I'm glad you're feeling happy. What's bringing you joy today?",
    "Your happiness is contagious! Keep enjoying those positive moments.",
    "It's beautiful that you're feeling happy. Remember this feeling for tougher days."
  ],
  "angry": [
    "I understand you're feeling angry. It's okay to feel this way. Try taking some deep breaths.",
    "Anger is a valid emotion. Let's find a healthy way to express it. Maybe try some physical activity?",
    "I hear your frustration. Sometimes it helps to step away and cool down before addressing what's bothering you."
  ],
  "default": [
    "Thank you for sharing with me. I'm here to listen and support you.",
    "Your feelings are valid. Would you like to tell me more about what's on your mind?",
    "I'm here for you. Sometimes just talking about our feelings can help us process them."
  ]
};

const microCoachingTips = {
  "happy": "Keep this positive energy going! Try doing something kind for someone else today.",
  "sad": "It's okay to feel sad. Try reaching out to a friend or doing a small activity you enjoy.",
  "anxious": "When anxious, try the 5-4-3-2-1 grounding technique: 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste.",
  "angry": "When angry, try counting to 10 or doing some quick physical exercise to release tension.",
  "calm": "You're in a peaceful state. This is a great time for reflection or creative activities.",
  "excited": "Channel this energy into something productive or share your excitement with someone you care about!",
  "confused": "Feeling confused is normal. Try writing down your thoughts to help organize them.",
  "grateful": "Gratitude is powerful! Consider keeping a gratitude journal to capture these moments.",
  "lonely": "Loneliness is hard. Consider reaching out to someone or joining an online community with shared interests.",
  "stressed": "Stress happens to everyone. Try breaking big tasks into smaller, manageable steps."
};

// App state
let moodEntries = [];

// DOM Elements
const emotionInput = document.getElementById('emotionInput');
const generateArtBtn = document.getElementById('generateArtBtn');
const artDisplay = document.getElementById('artDisplay');
const artImage = document.getElementById('artImage');
const artCaption = document.getElementById('artCaption');

const chatInput = document.getElementById('chatInput');
const sendChatBtn = document.getElementById('sendChatBtn');
const chatLog = document.getElementById('chatLog');

const moodButtons = document.querySelectorAll('.mood-btn');
const moodTip = document.getElementById('moodTip');
const tipText = document.getElementById('tipText');
const moodList = document.getElementById('moodList');

// Utility Functions
function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function normalizeEmotion(emotion) {
  return emotion.toLowerCase().trim();
}

function findEmotionInText(text) {
  const normalizedText = text.toLowerCase();
  const emotions = Object.keys(chatbotResponses);
  
  for (let emotion of emotions) {
    if (normalizedText.includes(emotion)) {
      return emotion;
    }
  }
  return 'default';
}

function getRandomResponse(responses) {
  return responses[Math.floor(Math.random() * responses.length)];
}

function addFadeInAnimation(element) {
  element.classList.add('fade-in');
  setTimeout(() => element.classList.remove('fade-in'), 250);
}

// Improved image loading function
function loadImageSafely(url, onSuccess, onError) {
  const img = new Image();
  img.onload = () => onSuccess(url);
  img.onerror = () => onError();
  img.src = url;
}

// Emotion Art Generator
function generateEmotionArt() {
  const emotion = normalizeEmotion(emotionInput.value);
  
  if (!emotion) {
    alert('Please enter an emotion first!');
    emotionInput.focus();
    return;
  }
  
  // Add loading state
  generateArtBtn.classList.add('loading');
  generateArtBtn.textContent = 'Generating...';
  
  // Simulate loading delay for better UX
  setTimeout(() => {
    const imageUrl = emotionArtMapping[emotion] || emotionArtMapping['calm'];
    
    // Try to load the image safely
    loadImageSafely(
      imageUrl,
      (url) => {
        // Success - image loaded
        artImage.src = url;
        artImage.alt = `Art representing ${emotion}`;
        artCaption.textContent = `Your ${emotion} feeling expressed through art`;
        
        // Show art display with animation
        artDisplay.classList.remove('hidden');
        addFadeInAnimation(artDisplay);
      },
      () => {
        // Error - use fallback
        artImage.src = emotionArtMapping['calm'];
        artImage.alt = `Art representing emotions`;
        artCaption.textContent = `Beautiful imagery to reflect on your ${emotion} feelings`;
        
        artDisplay.classList.remove('hidden');
        addFadeInAnimation(artDisplay);
      }
    );
    
    // Reset button state
    generateArtBtn.classList.remove('loading');
    generateArtBtn.textContent = 'Generate Art';
    
    // Clear input
    emotionInput.value = '';
  }, 800);
}

// Chatbot functionality
function sendChatMessage() {
  const message = chatInput.value.trim();
  
  if (!message) {
    alert('Please type a message first!');
    chatInput.focus();
    return;
  }
  
  // Add user message
  addChatMessage(message, 'user');
  
  // Clear input
  chatInput.value = '';
  
  // Generate bot response after a short delay
  setTimeout(() => {
    const detectedEmotion = findEmotionInText(message);
    const responses = chatbotResponses[detectedEmotion] || chatbotResponses['default'];
    const response = getRandomResponse(responses);
    
    addChatMessage(response, 'bot');
  }, 1000);
}

function addChatMessage(message, sender) {
  const messageElement = document.createElement('div');
  messageElement.className = `chat-message chat-message--${sender}`;
  
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  bubble.textContent = message;
  
  messageElement.appendChild(bubble);
  chatLog.appendChild(messageElement);
  
  // Add animation
  addFadeInAnimation(messageElement);
  
  // Auto-scroll to bottom
  chatLog.scrollTop = chatLog.scrollHeight;
}

// Mood Tracker functionality
function logMood(mood) {
  const timestamp = new Date();
  const entry = {
    mood: mood,
    time: timestamp,
    id: Date.now()
  };
  
  // Add to beginning of array (most recent first)
  moodEntries.unshift(entry);
  
  // Keep only last 5 entries
  if (moodEntries.length > 5) {
    moodEntries = moodEntries.slice(0, 5);
  }
  
  // Update UI
  updateMoodHistory();
  showMoodTip(mood);
  
  // Visual feedback on button
  const clickedButton = document.querySelector(`[data-mood="${mood}"]`);
  clickedButton.classList.add('selected');
  setTimeout(() => clickedButton.classList.remove('selected'), 1000);
}

function updateMoodHistory() {
  moodList.innerHTML = '';
  
  if (moodEntries.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'No mood entries yet. Start by selecting your current mood!';
    li.style.fontStyle = 'italic';
    li.style.color = 'var(--color-text-secondary)';
    moodList.appendChild(li);
    return;
  }
  
  moodEntries.forEach(entry => {
    const li = document.createElement('li');
    
    const moodSpan = document.createElement('span');
    moodSpan.textContent = `${getMoodEmoji(entry.mood)} ${capitalizeFirst(entry.mood)}`;
    
    const timeSpan = document.createElement('span');
    timeSpan.className = 'mood-time';
    timeSpan.textContent = formatTime(entry.time);
    
    li.appendChild(moodSpan);
    li.appendChild(timeSpan);
    moodList.appendChild(li);
    
    addFadeInAnimation(li);
  });
}

function showMoodTip(mood) {
  const tip = microCoachingTips[mood] || microCoachingTips['calm'];
  tipText.textContent = tip;
  
  moodTip.classList.remove('hidden');
  addFadeInAnimation(moodTip);
}

function getMoodEmoji(mood) {
  const emojiMap = {
    happy: '😊',
    sad: '😢',
    anxious: '😰',
    calm: '😌',
    angry: '😠',
    excited: '🤩',
    confused: '🤔',
    grateful: '🙏'
  };
  return emojiMap[mood] || '😐';
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
  // Art Generator
  generateArtBtn.addEventListener('click', generateEmotionArt);
  emotionInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      generateEmotionArt();
    }
  });
  
  // Chatbot
  sendChatBtn.addEventListener('click', sendChatMessage);
  chatInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendChatMessage();
    }
  });
  
  // Mood Tracker
  moodButtons.forEach(button => {
    button.addEventListener('click', function() {
      const mood = this.dataset.mood;
      logMood(mood);
    });
  });
  
  // Initialize mood history
  updateMoodHistory();
  
  // Focus on first input for better UX
  emotionInput.focus();
  
  // Pre-load some images to improve performance
  Object.values(emotionArtMapping).forEach(url => {
    const img = new Image();
    img.src = url;
  });
});