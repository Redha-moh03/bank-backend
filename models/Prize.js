const mongoose = require("mongoose");
const prizeSchema = new mongoose.Schema({
    prize: {
        type: Number,
        required: true,
        min: 100,
    }
}, { timestamps: true })

const Prize = mongoose.model("Prize", prizeSchema);

module.exports = Prize;
