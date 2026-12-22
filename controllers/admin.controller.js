const User = require('../models/User')
const Checking = require('../models/Checking')
const Savings = require('../models/Savings')
const Transfer = require('../models/Transfer')
const { generateUniqueIBAN } = require('../helper/generateIBAN')
const bcrypt = require("bcrypt");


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
        const allUsers = await User.find().skip({ role: 'admin' })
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
        res.status(200).json(oneUser, checkingAccount, savingsAccount, transfers)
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
        res.status(200).json({ sum: sumOfBalance[0].balance })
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
        res.status(200).json({ sum: sumOfBalance[0].balance })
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
    sumSavings
}