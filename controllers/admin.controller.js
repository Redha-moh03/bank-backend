const User = require('../models/User')
const Checking = require('../models/Checking')
const Savings = require('../models/Savings')
const Transfer = require('../models/Transfer')
const { generateUniqueIBAN } = require('../helper/generateIBAN')
const bcrypt = require("bcrypt");
const Card = require('../models/Card')
const Prize = require('../models/Prize')
const { generateCard } = require('../helper/generateCard')
const { randomInt } = require('crypto')

async function signUp(req, res) {
    try {
        const { username, password, cpr, email } = req.body;

        // Validation
        if (!username || !password || !cpr || !email) return res.status(400).json({ message: "Username, cpr,email  password are required.", });
        if (password.length < 6) return res.status(400).json({ message: "Password must be more than 6 characters", });
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) return res.status(400).json({ message: "invalid email", });
        if (typeof cpr !== "string" || !/^\d+$/.test(cpr)) {
            return res.status(400).json({ message: "cpr must be a numeric string" });
        }

        const user = await User.create({
            username,
            cpr,
            email,
            hashedPassword: await bcrypt.hash(password, 12),
        });

        const { _id, createdAt, updatedAt } = user;

        res
            .status(201)
            .json({ username: user.username, _id, createdAt, updatedAt });
    } catch (err) {
        console.log(err);
        if (err.name === "ValidationError") {
            return res.status(400).json({
                message: err.message,
            });
        }
        if (err.code === 11000) {
            return res.status(409).json({
                message: "Username already exists",
            });
        }

        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
}

async function createChecking(req, res) {
    try {
        if (await Checking.exists({ user: req.params.userId })) return res.status(400).json({ message: "You already have a checking account" })
        const account = generateUniqueIBAN()
        const accountNumber = account.accountNumber
        const iban = account.iban
        const newChecking = await Checking.create({
            iban: iban,
            accountNumber: accountNumber,
            user: req.params.userId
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

async function createSavings(req, res) {
    try {
        if (await Savings.exists({ user: req.params.userId })) return res.status(400).json({ message: "You already have a Savings account" })
        const account = generateUniqueIBAN()
        const accountNumber = account.accountNumber
        const iban = account.iban
        const newSavings = await Savings.create({
            iban: iban,
            accountNumber: accountNumber,
            user: req.params.userId
        })
        res
            .status(201)
            .json(newSavings);
    } catch (err) {
        console.log(err)
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getAllUsers(req, res) {
    try {
        const allUsers = await User.find({ role: "user" })
        res.status(200).json(allUsers)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getUserDetails(req, res) {
    try {
        const oneUser = await User.findById(req.params.userId)
        const checkingAccount = await Checking.findOne({ user: req.params.userId })
        const savingsAccount = await Savings.findOne({ user: req.params.userId })
        const transfers = await Transfer.find({ user: req.params.userId })
        const cards = await Card.find({ user: req.params.userId })
        if (!oneUser) return res.status(404).json({ message: 'User not found' })
        res.status(200).json({ user: oneUser, checking: checkingAccount, savings: savingsAccount, transfers, cards })
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function deleteChecking(req, res) {
    try {
        await Checking.findOneAndDelete({ user: req.params.userId })
        await Card.findOneAndDelete({ user: req.params.userId, type: 'debit' })
        res.sendStatus(204)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function deleteSavings(req, res) {
    try {
        await Savings.findOneAndDelete({ user: req.params.userId })
        res.sendStatus(204)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getAllTransations(req, res) {
    try {
        const allTransations = await Transfer.find()
        res.status(200).json(allTransations)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function addMoney(req, res) {
    try {
        const { userIban, amount } = req.body
        if (amount <= 0) return res.status(400).json({ message: 'cannot transfer negative amount of money' })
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
        }
        if (transferToAccount1) {
            await Savings.findByIdAndUpdate(transferToAccount1._id,
                {
                    $inc: { balance: +amount }
                }, { returnDocument: "after", runValidators: true })
        }
        res.status(200).json(transfer)

    }
    catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function sumCheckings(req, res) {
    try {
        const sumOfBalance = await Checking.aggregate([
            { $group: { _id: null, balance: { $sum: "$balance" } } }
        ])
        const count = await Checking.countDocuments()
        res.status(200).json({ sum: sumOfBalance[0]?.balance || 0, count })
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function sumSavings(req, res) {
    try {
        const sumOfBalance = await Savings.aggregate([
            { $group: { _id: null, balance: { $sum: "$balance" } } }
        ])
        const count = await Savings.countDocuments()
        res.status(200).json({ sum: sumOfBalance[0]?.balance || 0, count })
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}


async function suspendUser(req, res) {
    try {
        const { suspended } = req.body
        const user = await User.findOneAndUpdate({ _id: req.params.userId, role: 'user' },
            { suspended },
            { returnDocument: "after" })
        if (!user) return res.status(404).json({ message: 'User not found' })
        res.status(200).json(user)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}


async function createCard(req, res) {
    try {
        const { type, limit } = req.body
        const owner = await User.findById(req.params.userId)
        if (!owner) return res.status(404).json({ message: 'User not found' })
        if (owner.role === 'admin') return res.status(403).json({ message: 'Admin cannot have accounts or cards' })
        if (!await Checking.exists({ user: owner._id })) return res.status(400).json({ message: 'User needs a checking account first' })
        if (type === 'credit' && !(Number(limit) > 0)) return res.status(400).json({ message: 'Credit limit must be more than 0' })
        const generated = generateCard()
        let cardLimit = 0
        if (type === 'credit') {
            cardLimit = limit
        }
        const card = await Card.create({
            cardNumber: generated.cardNumber,
            expiry: generated.expiry,
            type: type,
            limit: cardLimit,
            status: 'approved',
            user: owner._id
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


async function getAllCards(req, res) {
    try {
        const cards = await Card.find().populate('user', 'username')
        res.status(200).json(cards)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function updateCardStatus(req, res) {
    try {
        const { status, limit } = req.body
        const card = await Card.findById(req.params.cardId)
        if (!card) return res.status(404).json({ message: 'Card not found' })
        if (status === 'approved' && card.type === 'credit' && limit < 0) return res.status(400).json({ message: 'Credit limit must be more than 0' })
        if (limit !== undefined && card.type === 'credit') {
            card.limit = limit
        }
        card.status = status
        await card.save()
        res.status(200).json(card)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}


async function creditStats(req, res) {
    try {
        const stats = await Card.aggregate([
            { $match: { type: 'credit' } },
            { $group: { _id: "$status", count: { $sum: 1 }, totalLimit: { $sum: "$limit" } } }
        ])
        res.status(200).json(stats)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}


async function createPrize(req, res) {
    try {
        const prize = await Prize.create({ prize: req.body.prize })
        res.status(201).json(prize)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}


async function getPrizes(req, res) {
    try {
        const prizes = await Prize.find().populate('winner', 'username')
        res.status(200).json(prizes)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}


async function drawPrize(req, res) {
    try {
        const prize = await Prize.findById(req.params.prizeId)
        if (!prize) return res.status(404).json({ message: 'Prize not found' })
        if (prize.winner) return res.status(400).json({ message: 'This prize was already drawn' })
        const accounts = (await Savings.find().populate('user')).filter((oneUser) => {
            return (
                oneUser.user &&
                oneUser.user.role === 'user' &&
                !oneUser.user.suspended &&
                oneUser.balance >= 10
            )
        })
        const totalEntries = accounts.reduce((total, oneUser) => total + Math.floor(oneUser.balance / 10), 0)
        if (!totalEntries) return res.status(400).json({ message: 'There are no entries for this draw' })
        let ticket = randomInt(totalEntries)
        const winning = accounts.find(oneUser => (ticket -= Math.floor(oneUser.balance / 10)) < 0)
        const drawn = await Prize.findOneAndUpdate({ _id: prize._id, winner: null }, {
            winner: winning.user._id, winnerEntries: Math.floor(winning.balance / 10), totalEntries, drawnAt: new Date()
        }, { returnDocument: "after" }).populate('winner', 'username')
        if (!drawn) return res.status(400).json({ message: 'This prize was already drawn' })
        await Savings.findByIdAndUpdate(winning._id, { $inc: { balance: drawn.prize } })
        res.status(200).json(drawn)
    } catch (err) {
        if (res.headersSent) return
        if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
        if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
        if (err.status) return res.status(err.status).json({ message: err.message })
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

module.exports = {
    getAllTransations,
    signUp,
    createChecking,
    createSavings,
    getAllUsers,
    getUserDetails,
    deleteChecking,
    deleteSavings,
    addMoney,
    sumCheckings,
    sumSavings,
    suspendUser,
    createCard,
    getAllCards,
    updateCardStatus,
    creditStats,
    getPrizes,
    createPrize,
    drawPrize
}