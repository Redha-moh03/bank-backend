const mongoose = require("mongoose");
const transferSchema = new mongoose.Schema({
    transferType: {
        type: String,
        enum: ['credit', 'debit'],
        required: true,
    },
    amount: {
        type: Number,
        required: true,
        min: 0.1,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    iban: String,
    note: String
}, { timestamps: true })

const Transfer = mongoose.model("Transfer", transferSchema);

module.exports = Transfer;
