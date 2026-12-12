import { DioAccount } from "./DioAccount"

export class CompanyAccount extends DioAccount {

  constructor(name: string, accountNumber: number){
    super(name, accountNumber)
  }

  getLoan = (loanValue: number): void => {
    if(this.validateStatus() === true){
      console.log('Voce pegou um empréstimo de: ', loanValue);
      this.addToBalance(loanValue)
    }
    
    
  }
}
