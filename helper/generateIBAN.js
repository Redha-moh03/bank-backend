/**
 * Generates a unique Bahraini IBAN and Account Number for testing/mocking.
 * Format: BH + 2 check digits + 4-char bank code + 14-digit account number
 */
function generateUniqueIBAN(bankCode = 'REDH') {
    const countryCode = 'BH';

    // 1. Generate a unique 14-digit account number using timestamp + random digits
    const timestampPart = Date.now().toString().slice(-10); // Last 10 digits of timestamp
    const randomPart = Math.floor(1000 + Math.random() * 9000).toString(); // 4 random digits
    const accountNumber = timestampPart + randomPart;

    // 2. Construct the Basic Bank Account Number (BBAN)
    const bban = `${bankCode.toUpperCase()}${accountNumber}`;

    // 3. Calculate ISO 13616 Modulo 97 Check Digits
    // Move country code + '00' to the end of the BBAN
    const rearranged = `${bban}${countryCode}00`;

    // Convert letters to numbers (A=10, B=11, ..., Z=35)
    const numericString = rearranged
        .split('')
        .map(char => {
            const code = char.charCodeAt(0);
            return code >= 65 && code <= 90 ? (code - 55).toString() : char;
        })
        .join('');

    // Perform Modulo 97 using BigInt (to prevent JavaScript integer overflow)
    const remainder = BigInt(numericString) % 97n;
    const checkDigits = (98n - remainder).toString().padStart(2, '0');

    // 4. Assemble final IBAN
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
