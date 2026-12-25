user_chat = ["hi", "How are You", "Bye"]
bot_chat = ["Hello", "I'm fine", "Goodbye"]

def user_bot(user_chat, bot_chat):
    while True:
        word = input("You: ")

        found = False

        for i in range(len(user_chat)):
            if word.lower() == user_chat[i].lower():
                print("Bot:", bot_chat[i])
                found = True
                break

        else:
            print("Bot: Sorry, I didn't understand that.")

        choice = input("Continue chatting? (Y/N): ").lower()

        if choice == "no":
            break

user_bot(user_chat, bot_chat)