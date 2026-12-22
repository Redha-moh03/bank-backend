const { randomInt } = require('crypto')

function generateCard() {
    const cardNumber = '4' + Array.from({ length: 15 }, () => randomInt(10)).join('')
    const date = new Date()
    const expiry = `${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getFullYear() + 4).slice(-2)}`
    return { cardNumber, expiry }
}

module.exports = { generateCard }
