export abstract class DioAccount {
  private readonly name: string
  private readonly accountNumber: number
  private balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number){
    this.name = name
    this.accountNumber = accountNumber
  }

  getName = (): string => {
    return this.name
  }

  deposit = (deposit: number): void => {
    this.balance += deposit
  }

  withdraw = (withdrawValue: number): void => {
    if(this.validateStatus() === true && withdrawValue < this.balance){
      this.balance -= withdrawValue
    }else{
      console.log("Não é possível sacar")
    }
  }

  getBalance = (): void => {
    console.log(this.balance)
  }

  protected validateStatus = (): boolean => {
    if (this.status) {
      return this.status
    }

    throw new Error('Conta inválida')
  }

  protected addToBalance = (value: number): void => {
    this.balance += value
  }
}


