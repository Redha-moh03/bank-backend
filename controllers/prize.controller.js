const Prize = require('../models/Prize')
const Savings = require('../models/Savings')

async function getPrizes(req, res) {
    try {
        const account = await Savings.findOne({ user: req.user._id })
        const prizes = await Prize.find().populate('winner', 'username')
        if (!account) return res.status(200).json({ entries: 0, prizes })
        const entries = Math.floor(account.balance / 10)
        res.status(200).json({ entries: entries, prizes })
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

module.exports = { getPrizes }
