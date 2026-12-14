const mongoose = require("mongoose");
const transferSchema = new mongoose.Schema({
    transferType: {
        type: String,
        enum: ['cridit', 'debit'],
        required,
    },
    amount: {
        type: Number,
        required,
        min: 0.1,
    }
}, { timestamps: true })

const Transfer = mongoose.model("Transfer", transferSchema);

module.exports = Transfer;
