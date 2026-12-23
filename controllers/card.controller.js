const Card = require('../models/Card')
const Checking = require('../models/Checking')
const { generateCard } = require('../helper/generateCard')

async function userCards(req, res) {
    try {
        const cards = await Card.find({ user: req.user._id })
        res.status(200).json(cards)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}
async function createCredit(req, res) {
    try {
        if (req.user.role === 'admin') return res.status(403).json({ message: 'Admin cannot have accounts or cards' })
        const checkings = await Checking.findOne({ user: req.user._id })
        const userCard = await Card.findOne({ user: req.user._id, type: 'credit' })
        if (!checkings) return res.status(400).json({ message: 'You need a checking account first' })
        if (userCard) return res.status(400).json({ message: 'You already have a credit card or request' })
        const generated = generateCard()
        const card = await Card.create({
            cardNumber: generated.cardNumber,
            expiry: generated.expiry,
            type: 'credit',
            user: req.user._id
        })
        res.status(201).json(card)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function createDebit(req, res) {
    try {
        if (req.user.role === 'admin') return res.status(403).json({ message: 'Admin cannot have accounts or cards' })
        const checkings = await Checking.findOne({ user: req.user._id })
        const userCard = await Card.findOne({ user: req.user._id, type: 'debit' })
        if (!checkings) return res.status(400).json({ message: 'You need a checking account first' })
        if (userCard) return res.status(400).json({ message: 'You already have a debit card' })
        const generated = generateCard()
        const card = await Card.create({
            cardNumber: generated.cardNumber,
            status: "approved",
            expiry: generated.expiry,
            type: 'debit',
            user: req.user._id
        })
        res.status(201).json(card)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

module.exports = {
    userCards,
    createCredit,
    createDebit
}
