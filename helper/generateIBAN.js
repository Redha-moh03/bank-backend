
function generateUniqueIBAN(bankCode = 'REDH') {
    const countryCode = 'BH';

    const timestampPart = Date.now().toString().slice(-10);
    const randomPart = Math.floor(1000 + Math.random() * 9000).toString();
    const accountNumber = timestampPart + randomPart;

    const bban = `${bankCode.toUpperCase()}${accountNumber}`;

    const rearranged = `${bban}${countryCode}00`;

    const numericString = rearranged
        .split('')
        .map(char => {
            const code = char.charCodeAt(0);
            return code >= 65 && code <= 90 ? (code - 55).toString() : char;
        })
        .join('');

    const remainder = BigInt(numericString) % 97n;
    const checkDigits = (98n - remainder).toString().padStart(2, '0');

    const iban = `${countryCode}${checkDigits}${bban}`;

    return {
        accountNumber,
        iban,
        formattedIban: iban.replace(/(.{4})/g, '$1 ').trim()
    };
}

module.exports = {
    generateUniqueIBAN
}
