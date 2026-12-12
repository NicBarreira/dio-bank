import { DioAccount } from "./DioAccount"

export class PartnerAccount extends DioAccount{

    constructor(name: string, accountNumber: number){
        super(name, accountNumber)
    }

    deposit = (deposit: number): void => {
        if(this.validateStatus() === true) {
            this.addToBalance(deposit + 10)
        }
    }
}