const Checking = require('../models/Checking')
const Transfer = require('../models/Transfer')
const Savings = require('../models/Savings')

async function transferMoney(req, res) {
    try {
        const { userIban, amount } = req.body
        if (amount <= 0) return res.status(400).json({ message: 'cannot transfer negative amount of money' })
        const transferfrom = await Checking.findOne({ user: req.user._id })
        if (!transferfrom) return res.status(400).json({ message: 'you dont have a checking account' })
        if (transferfrom.balance < amount) { return res.status(400).json({ message: 'you dont have the balance' }) }
        const transferToAccount = await Checking.findOne({ iban: userIban })
        const transferToAccount1 = await Savings.findOne({ iban: userIban })
        if (!transferToAccount && !transferToAccount1) return res.status(400).json({ message: 'there is no user with that iban' })
        const transfer = await Transfer.create({
            user: req.user._id,
            userIban,
            amount,
        })
        if (transferToAccount) {
            await Checking.findByIdAndUpdate(transferToAccount._id,
                {
                    $inc: { balance: +amount }
                }, { returnDocument: "after", runValidators: true })
            await Checking.findByIdAndUpdate(transferfrom._id, {
                $inc: { balance: -amount }
            }, { returnDocument: "after", runValidators: true })
            res.status(200).json(transfer)
        }
        if (transferToAccount1) {
            await Savings.findByIdAndUpdate(transferToAccount1._id,
                {
                    $inc: { balance: +amount }
                }, { returnDocument: "after", runValidators: true })
            await Checking.findByIdAndUpdate(transferfrom._id, {
                $inc: { balance: -amount }
            }, { returnDocument: "after", runValidators: true })
            res.status(200).json(transfer)
        }
    } catch (err) {
        console.log(err)
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function transferMoneyFromSavings(req, res) {
    try {
        const { userIban, amount } = req.body
        if (amount <= 0) return res.status(400).json({ message: 'cannot transfer negative amount of money' })
        const transferfrom = await Savings.findOne({ user: req.user._id })
        if (!transferfrom) return res.status(400).json({ message: 'you dont have a checking account' })
        if (transferfrom.balance < amount) { return res.status(400).json({ message: 'you dont have the balance' }) }
        const transferToAccount = await Checking.findOne({ iban: userIban })
        const transferToAccount1 = await Savings.findOne({ iban: userIban })
        if (!transferToAccount && !transferToAccount1) return res.status(400).json({ message: 'there is no user with that iban' })
        const transfer = await Transfer.create({
            user: req.user._id,
            userIban,
            amount,
        })
        if (transferToAccount) {
            await Checking.findByIdAndUpdate(transferToAccount._id,
                {
                    $inc: { balance: +amount }
                }, { returnDocument: "after", runValidators: true })
            await Savings.findByIdAndUpdate(transferfrom._id, {
                $inc: { balance: -amount }
            }, { returnDocument: "after", runValidators: true })
            res.status(200).json(transfer)
        }
        if (transferToAccount1) {
            await Savings.findByIdAndUpdate(transferToAccount1._id,
                {
                    $inc: { balance: +amount }
                }, { returnDocument: "after", runValidators: true })
            await Savings.findByIdAndUpdate(transferfrom._id, {
                $inc: { balance: -amount }
            }, { returnDocument: "after", runValidators: true })
            res.status(200).json(transfer)
        }
    } catch (err) {
        console.log(err)
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}


async function getOneUserTransations(req, res) {
    try {
        const allTransations = await Transfer.find({ user: req.user._id })
        res.status(201).json(allTransations)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getAllUserTransations(req, res) {
    try {
        const allTransations = await Transfer.find()
        res.status(201).json(allTransations)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}



module.exports = {
    transferMoney,
    getOneUserTransations,
    getAllUserTransations,
    transferMoneyFromSavings
}