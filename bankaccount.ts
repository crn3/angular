export class BankAccount {
    private iban: string;
    private customername: string;
    private balance: number;
    private interestRate: number;

    constructor(iban: string, customername:string, balance?: number){
        this.iban=iban;
        this.customername = customername;
        if(balance==undefined)
            this.balance=0;
        else
            this.balance=balance;
        this.interestRate=0.1
    }

    getBalance(){
        return this.balance;
    }

    setBalance(balance: number){
        this.balance=balance;
    }

    deposit(amount: number){
        this.balance += amount;
    }

    withdraw(amount: number){
        this.balance -= amount;
    }

    getIBAN(){
        return this.iban;
    }

    getCustomerName(){
        return this.customername;
    }

    private calculateInterest(){
        return this.balance*this.interestRate;
    }

    print(){
        //console.log(this);
        return `BankAccount[iban=${this.iban}];customer name=${this.customername};balance=${this.balance}]`;
    }

    getBalancePlusInterest(){
        return this.balance+this.calculateInterest();
    }

}