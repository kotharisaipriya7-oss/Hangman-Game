user_chat = ["hi", "how are you", "bye"]
bot_chat = ["Hello!", "I'm fine, thank you.", "Goodbye!"]


def user_bot(user_chat, bot_chat):
    print("BASIC CHATBOT")
    print("Try: hi, how are you, or bye")

    while True:
        word = input("\nYou: ").strip()

        if word == "":
            print("Bot: Please type a message.")
            continue

        found = False

        for i in range(len(user_chat)):
            if word.lower() == user_chat[i]:
                print("Bot:", bot_chat[i])
                found = True
                break

        if not found:
            print("Bot: Sorry, I didn't understand that.")

        if word.lower() == "bye":
            break

        while True:
            choice = input("Continue chatting? (Y/N): ").strip().lower()

            if choice in ("y", "yes"):
                break
            elif choice in ("n", "no"):
                print("Bot: Goodbye!")
                return
            else:
                print("Please enter Y or N.")


if __name__ == "__main__":
    user_bot(user_chat, bot_chat)
