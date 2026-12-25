# Basic Chatbot

**CodeAlpha Internship – Task 3**

This is a small rule-based chatbot. It checks a message against a list of phrases and displays the reply stored for that phrase. If it cannot find a match, it shows a fallback message.

## Try the Web Version

[Open the chatbot](https://kotharisaipriya7-oss.github.io/codealpha_tasks/Task-3-Basic-Chatbot/)

## Example Messages

| Message | Reply |
|---|---|
| hi | Hello! |
| how are you | I'm fine, thank you. |
| bye | Goodbye! |
| anything else | Sorry, I didn't understand that. |

The matching ignores uppercase and lowercase differences, but the message should otherwise match one of the phrases above.

## Features

- Predefined user messages and bot replies.
- A fallback response when there is no match.
- Empty messages are ignored.
- Press Enter or click Send to send a message.
- The chat box scrolls to the latest message.

## Run It on Your Computer

### Python version

Open a terminal in this folder and run:

```bash
python chatbot.py
```

### Web version

Open `index.html` in a browser. The page uses the separate `style.css` and `script.js` files in this folder.

## Technologies Used

- Python
- HTML
- CSS
- JavaScript

This project uses simple phrase matching. It does not use an AI model or natural language processing.
