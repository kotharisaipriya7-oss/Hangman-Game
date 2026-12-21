stock_prices = {
    "AAPL": 180,
    "TSLA": 250,
    "GOOGL": 140,
    "MSFT": 400
}

total_investment = 0
portfolio = {}

while True:

    stock_name = input("Enter stock name: ").upper()
    quantity = int(input("Enter quantity: "))

    if stock_name in stock_prices:

        price = stock_prices[stock_name]
        investment = price * quantity

        portfolio[stock_name] = quantity
        total_investment += investment

    else:
        print("Stock not available")

    choice = input("Add another stock? (yes/no): ").lower()

    if choice == "no":
        break
