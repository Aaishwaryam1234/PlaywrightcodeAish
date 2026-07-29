require('dotenv').config();
const { encrypt } = require('./crypto');

const plainPassword = process.argv[2];

if(!plainPassword){
    console.error('Usage: node utils/encryptPassword.js <plainPassword>');
    process.exit(1);
}
if(!process.env.ENCRYPTION_KEY){
    console.error('Set ENCRYPTION_KEY in your .env before running this script.');
    process.exit(1);
}

console.log(encrypt(plainPassword, process.env.ENCRYPTION_KEY));
