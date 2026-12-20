const Checking = require('../models/Checking')
const Transfer = require('../models/Transfer')
const { generateUniqueIBAN } = require('../helper/generateIBAN')

async function createChecking(req, res) {
    try {
        if (await Checking.exists({ user: req.user._id })) return res.status(400).json({ message: "You already have a checking account" })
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
async function getAll(req, res) {
    try {
        const allAccounts = await Checking.find()
        res.status(200).json(allAccounts)
    } catch (err) {
        console.log(err)
    }
}
async function deleteAccount(req, res) {
    const deletedAccount = await Checking.findOne({ user: req.user._id })
    if (!deleteAccount) return res.status(400).json({ message: "You dont have an account" })
    await Checking.findByIdAndDelete(deletedAccount._id)
    res.sendStatus(204)
}
async function getOne(req, res) {
    try {
        const oneAccounts = await Checking.findOne({ user: req.user._id })
        res.status(200).json(oneAccounts)
    } catch (err) {
        console.log(err)
    }
}
module.exports = {
    createChecking,
    getAll,
    deleteAccount,
    getOne
}