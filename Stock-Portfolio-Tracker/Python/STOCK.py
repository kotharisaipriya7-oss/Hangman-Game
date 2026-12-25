stock_prices = {
    "AAPL": 180,
    "TSLA": 250,
    "GOOGL": 140,
    "MSFT": 400
}

portfolio = {}

print("STOCK PORTFOLIO TRACKER")
print("Available stocks:", ", ".join(stock_prices))

while True:
    stock_name = input("\nEnter stock name: ").strip().upper()

    if stock_name not in stock_prices:
        print("Stock not available. Please choose from the list.")
    else:
        try:
            quantity = int(input("Enter quantity: "))

            if quantity <= 0:
                print("Quantity must be greater than 0.")
            else:
                # Add to the quantity if this stock is already in the portfolio.
                portfolio[stock_name] = portfolio.get(stock_name, 0) + quantity
                print(f"{quantity} shares of {stock_name} added.")

        except ValueError:
            print("Please enter a whole number for the quantity.")

    while True:
        choice = input("Add another stock? (yes/no): ").strip().lower()

        if choice in ("yes", "y"):
            break
        elif choice in ("no", "n"):
            choice = "no"
            break
        else:
            print("Please enter yes or no.")

    if choice == "no":
        break

print("\nYOUR PORTFOLIO")
print("-" * 38)

total_investment = 0

if not portfolio:
    print("No stocks were added.")
else:
    for stock_name, quantity in portfolio.items():
        price = stock_prices[stock_name]
        investment = price * quantity
        total_investment += investment

        print(f"{stock_name}: {quantity} shares x ${price} = ${investment}")

    print("-" * 38)
    print(f"Total investment: ${total_investment}")
