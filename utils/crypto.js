const crypto = require('crypto');

const ALGORITHM = 'aes-256-cbc';

function deriveKey(secret){
    return crypto.createHash('sha256').update(String(secret)).digest();
}

function encrypt(plainText, secret){
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(ALGORITHM, deriveKey(secret), iv);
    const encrypted = Buffer.concat([cipher.update(plainText, 'utf8'), cipher.final()]);
    return `${iv.toString('hex')}:${encrypted.toString('hex')}`;
}

function decrypt(cipherText, secret){
    const [ivHex, encryptedHex] = cipherText.split(':');
    const iv = Buffer.from(ivHex, 'hex');
    const encrypted = Buffer.from(encryptedHex, 'hex');
    const decipher = crypto.createDecipheriv(ALGORITHM, deriveKey(secret), iv);
    const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
    return decrypted.toString('utf8');
}

module.exports = { encrypt, decrypt };
