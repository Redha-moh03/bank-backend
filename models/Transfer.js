const mongoose = require("mongoose");
const transferSchema = new mongoose.Schema({
    transferType: {
        type: String,
        enum: ['cridit', 'debit'],
        required: true,
    },
    amount: {
        type: Number,
        required: true,
        min: 0.1,
    }
}, { timestamps: true })

const Transfer = mongoose.model("Transfer", transferSchema);

module.exports = Transfer;
