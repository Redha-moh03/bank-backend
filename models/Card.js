const mongoose = require("mongoose");

const cardSchema = new mongoose.Schema({
    type: {
        type: String,
        required: true,
        enum: ['debit', 'credit']
    },
    cardNumber: {
        type: String,
        required: true,
        unique: true
    },
    expiry: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'suspended'],
        default: 'pending'
    },
    limit: {
        type: Number,
        min: 0, default: 0
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', required: true
    }
}, { timestamps: true })
cardSchema.index({ user: 1, type: 1 }, { unique: true })

const Card = mongoose.model("Card", cardSchema);
module.exports = Card;
