export class BankAccount {
    iban;
    customername;
    balance;
    interestRate;
    constructor(iban, customername, balance) {
        this.iban = iban;
        this.customername = customername;
        if (balance == undefined)
            this.balance = 0;
        else
            this.balance = balance;
        this.interestRate = 0.1;
    }
    getBalance() {
        return this.balance;
    }
    setBalance(balance) {
        this.balance = balance;
    }
    deposit(amount) {
        this.balance += amount;
    }
    withdraw(amount) {
        this.balance -= amount;
    }
    getIBAN() {
        return this.iban;
    }
    getCustomerName() {
        return this.customername;
    }
    calculateInterest() {
        return this.balance * this.interestRate;
    }
    print() {
        //console.log(this);
        return `BankAccount[iban=${this.iban}];customer name=${this.customername};balance=${this.balance}]`;
    }
    getBalancePlusInterest() {
        return this.balance + this.calculateInterest();
    }
}
