const mongoose = require("mongoose");
const checkingSchema = new mongoose.Schema({
    balance: {
        type: Number,
        required,
        min: 0.1,
    },
    iban: {
        type: String,
        required,
        trim: true,
        unique: true
    },
    accountNumber: {
        type: Number,
        required,
        unique: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        unique: true
    }
}, { timestamps: true })

const Checking = mongoose.model("Checking", checkingSchema);

module.exports = Checking;