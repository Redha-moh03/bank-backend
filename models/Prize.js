const mongoose = require("mongoose");
const prizeSchema = new mongoose.Schema({
    prize: {
        type: Number,
        required: true,
        min: 100,
    },
    winner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    winnerEntries: Number,
    totalEntries: Number,
    drawnAt: Date
}, { timestamps: true })

const Prize = mongoose.model("Prize", prizeSchema);

module.exports = Prize;
