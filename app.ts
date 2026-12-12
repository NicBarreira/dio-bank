import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount } from './class/PeopleAccount'
import { PartnerAccount } from './class/PartnerAccount'

const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Nath', 10)
console.log(peopleAccount)
peopleAccount.deposit(10)
console.log(peopleAccount)
peopleAccount.withdraw(9)
console.log(peopleAccount)


const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)
companyAccount.deposit(20)
console.log(companyAccount)
companyAccount.getLoan(20)
console.log(companyAccount)

const partnerAccount: PartnerAccount = new PartnerAccount('Nicolas', 30)
partnerAccount.deposit(100);
console.log(partnerAccount)


