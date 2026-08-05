// Replace with your actual key from Google AI Studio
const API_KEY = "YOUR_GEMINI_API_KEY"; 
const API_URL = `https://googleapis.com{API_KEY}`;

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// Helper function to append messages to the chat screen
function appendMessage(text, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", `${sender}-message`);
    messageDiv.textContent = text;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll down
}

// Asynchronous function to fetch response from the API
async function fetchBotResponse(userMessage) {
    // Append a placeholder loading message
    const loadingDiv = document.createElement("div");
    loadingDiv.classList.add("message", "bot-message");
    loadingDiv.textContent = "Typing...";
    chatBox.appendChild(loadingDiv);

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: userMessage }] }]
            })
        });

        const data = await response.json();
        chatBox.removeChild(loadingDiv); // Remove loading text

        // Extract text from Gemini API response structure
        const botReply = data.candidates[0].content.parts[0].text;
        appendMessage(botReply, "bot");
    } catch (error) {
        chatBox.removeChild(loadingDiv);
        appendMessage("Oops! Something went wrong. Please check your API key.", "bot");
        console.error("API Error:", error);
    }
}

// Handle send action
function handleSendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    appendMessage(message, "user");
    userInput.value = ""; // Clear input field
    fetchBotResponse(message);
}

// Event Listeners
sendBtn.addEventListener("click", handleSendMessage);
userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleSendMessage();
});

