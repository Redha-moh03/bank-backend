const mongoose = require("mongoose");
const checkingSchema = new mongoose.Schema({
    balance: {
        type: Number,
        required,
        min: 0.1,
    }
}, { timestamps: true })

const Checking = mongoose.model("Checking", checkingSchema);

module.exports = Checking;
