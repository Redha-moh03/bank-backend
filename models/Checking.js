const mongoose = require("mongoose");
const checkingSchema = new mongoose.Schema({
    balance: {
        type: Number,
        required: true,
        min: 0,
        default: 10,
    },
    iban: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    accountNumber: {
        type: Number,
        required: true,
        unique: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
        unique: true
    }
}, { timestamps: true })

const Checking = mongoose.model("Checking", checkingSchema);

module.exports = Checking;