const userChat = ["hi", "how are you", "bye"];
const botChat = ["Hello!", "I'm fine, thank you.", "Goodbye!"];

const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

function addMessage(message, className) {
    const messageElement = document.createElement("p");
    messageElement.className = className;
    messageElement.textContent = message;
    chatBox.appendChild(messageElement);

    // Keep the latest message visible.
    chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage(event) {
    event.preventDefault();

    const word = userInput.value.trim();

    if (word === "") {
        userInput.focus();
        return;
    }

    addMessage("You: " + word, "user");

    const message = word.toLowerCase();
    const replyIndex = userChat.indexOf(message);

    if (replyIndex !== -1) {
        addMessage("Bot: " + botChat[replyIndex], "bot");
    } else {
        addMessage("Bot: Sorry, I didn't understand that.", "bot");
    }

    userInput.value = "";
    userInput.focus();

    if (message === "bye") {
        userInput.disabled = true;
        chatForm.querySelector("button").disabled = true;
    }
}

chatForm.addEventListener("submit", sendMessage);
