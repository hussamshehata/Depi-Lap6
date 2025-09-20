function BankAccount(accountNumber, balance) {
    this._accountNumber = accountNumber;
    this._balance = balance;
}

// Getter and Setter for accountNumber
Object.defineProperty(BankAccount.prototype, 'accountNumber', {
    get: function() {
        return this._accountNumber;
    },
    set: function(newAccountNumber) {
        this._accountNumber = newAccountNumber;
    }
});

// Getter and Setter for balance
Object.defineProperty(BankAccount.prototype, 'balance', {
    get: function() {
        return this._balance;
    },
    set: function(newBalance) {
        if (newBalance >= 0) {
            this._balance = newBalance;
        } else {
            console.log("Balance cannot be negative.");
        }
    }
});

// Instance method: deposit
BankAccount.prototype.deposit = function(amount) {
    if (amount > 0) {
        this._balance += amount;
        console.log(`Deposited ${amount}. New balance: ${this._balance}`);
    } else {
        console.log("Deposit amount must be positive.");
    }
};

// Static method: transferFunds
BankAccount.transferFunds = function(fromAccount, toAccount, amount) {
    if (amount > 0 && fromAccount.balance >= amount) {
        fromAccount.balance -= amount;
        toAccount.balance += amount;
        console.log(`Transferred ${amount} from Account ${fromAccount.accountNumber} to Account ${toAccount.accountNumber}.`);
    } else {
        console.log("Transfer failed: insufficient funds or invalid amount.");
    }
};

// Example usage
const account1 = new BankAccount("1234567890", 500);
const account2 = new BankAccount("0987654321", 300);
account1.deposit(200);
BankAccount.transferFunds(account1, account2, 400);
console.log(`Account 1 Balance: ${account1.balance}`);
console.log(`Account 2 Balance: ${account2.balance}`);