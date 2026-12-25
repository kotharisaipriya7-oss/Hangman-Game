let user_chat = ["hi", "How are You", "Bye"];

let bot_chat = ["Hello", "I'm fine", "Goodbye"];

function sendMessage() {

    let word = document.getElementById("user-input").value.trim();

    if (word === "") {
        return;
    }

    let chatBox = document.getElementById("chat-box");

    // Display user's message
    let userMessage = document.createElement("p");
    userMessage.className = "user";
    userMessage.textContent = "You: " + word;

    chatBox.appendChild(userMessage);

    let found = false;

    // Check for matching message
    for (let i = 0; i < user_chat.length; i++) {

        if (word.toLowerCase() === user_chat[i].toLowerCase()) {

            let botMessage = document.createElement("p");
            botMessage.className = "bot";
            botMessage.textContent = "Bot: " + bot_chat[i];

            chatBox.appendChild(botMessage);

            found = true;
            break;
        }
    }

    // If no match is found
    if (!found) {

        let botMessage = document.createElement("p");
        botMessage.className = "bot";
        botMessage.textContent = "Bot: Sorry, I didn't understand that.";

        chatBox.appendChild(botMessage);
    }

    // Clear input
    document.getElementById("user-input").value = "";

    // Scroll to latest message
    chatBox.scrollTop = chatBox.scrollHeight;
}