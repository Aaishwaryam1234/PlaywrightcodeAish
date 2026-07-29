require('dotenv').config();
const testData = require('../testdata/testdata.json');
const { decrypt } = require('./crypto');

function getUser(userKey){
    const user = testData.users[userKey];
    if(!user){
        throw new Error(`No test user configured for key "${userKey}" in testdata/testdata.json`);
    }
    const encryptedPassword = process.env[user.passwordEnvVar];
    if(!encryptedPassword){
        throw new Error(`Missing environment variable "${user.passwordEnvVar}" for user "${userKey}" (check your .env file)`);
    }
    if(!process.env.ENCRYPTION_KEY){
        throw new Error('Missing ENCRYPTION_KEY in .env - required to decrypt stored passwords');
    }
    const password = decrypt(encryptedPassword, process.env.ENCRYPTION_KEY);
    return { username: user.email, password };
}

function getProducts(productKey){
    const products = testData.products[productKey];
    if(!products){
        throw new Error(`No product set configured for key "${productKey}" in testdata/testdata.json`);
    }
    return products;
}

module.exports = { getUser, getProducts };
