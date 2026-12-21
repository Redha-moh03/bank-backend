const { generateUniqueIBAN } = require('../helper/generateIBAN')
const Savings = require('../models/Savings')

async function createSavings(req, res) {
    try {
        if (await Savings.exists({ user: req.user._id })) return res.status(400).json({ message: "You already have a Savings account" })
        const account = generateUniqueIBAN()
        const accountNumber = account.accountNumber
        const iban = account.iban
        const newSavings = await Savings.create({
            iban: iban,
            accountNumber: accountNumber,
            user: req.user._id
        })
        res
            .status(201)
            .json(newSavings);
    } catch (err) {
        console.log(err)
    }
}

async function getAll(req, res) {
    try {
        const allAccounts = await Savings.find()
        res.status(200).json(allAccounts)
    } catch (err) {
        console.log(err)
    }
}

async function deleteAccount(req, res) {
    const deletedAccount = await Savings.findOne({ user: req.user._id })
    if (!deletedAccount) return res.status(400).json({ message: "You dont have an account" })
    await Savings.findByIdAndDelete(deletedAccount._id)
    res.sendStatus(204)
}

async function getOne(req, res) {
    try {
        const oneAccounts = await Savings.findOne({ user: req.user._id })
        res.status(200).json(oneAccounts)
    } catch (err) {
        console.log(err)
    }
}
module.exports = {
    createSavings,
    getAll,
    getOne,
    deleteAccount
}