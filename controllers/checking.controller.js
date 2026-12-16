const Checking = require('../models/Checking')
const { generateUniqueIBAN } = require('../helper/generateIBAN')

async function createChecking(req, res) {
    try {
        const account = generateUniqueIBAN()
        const accountNumber = account.accountNumber
        const iban = account.iban
        const { balance, } = req.body;
        const newChecking = await Checking.create({
            balance,
            iban: iban,
            accountNumber: accountNumber,
            user: req.user._id
        })
        res
            .status(201)
            .json(newChecking);
    } catch (err) {
        console.log(err)
    }
}

module.exports = {
    createChecking
}