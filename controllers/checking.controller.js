const Checking = require('../models/Checking')
const { generateUniqueIBAN } = require('../helper/generateIBAN')
const Card = require('../models/Card')

async function createChecking(req, res) {
    try {
        if (req.user.role === 'admin') return res.status(403).json({ message: 'Admin cannot have accounts or cards' })
        if (await Checking.exists({ user: req.user._id })) return res.status(400).json({ message: "You already have a checking account" })
        const account = generateUniqueIBAN()
        const accountNumber = account.accountNumber
        const iban = account.iban
        const newChecking = await Checking.create({
            iban: iban,
            accountNumber: accountNumber,
            user: req.user._id
        })
        res
            .status(201)
            .json(newChecking);
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}


async function getAll(req, res) {
    try {
        const allAccounts = await Checking.find()
        res.status(200).json(allAccounts)
    } catch (err) {
        console.log(err)
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}


async function deleteAccount(req, res) {
    try {
        const deletedAccount = await Checking.findOne({ user: req.user._id })
        if (!deletedAccount) return res.status(400).json({ message: "You dont have an account" })
        await Checking.findByIdAndDelete(deletedAccount._id)
        await Card.findOneAndDelete({ user: req.user._id, type: 'debit' })
        res.sendStatus(204)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}


async function getOne(req, res) {
    try {
        const oneAccounts = await Checking.findOne({ user: req.user._id })
        res.status(200).json(oneAccounts)
    } catch (err) {
        console.log(err)
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}


module.exports = {
    createChecking,
    getAll,
    deleteAccount,
    getOne
}