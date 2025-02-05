const mongoose = require('mongoose');

const AuthcodeSchema = new mongoose.Schema({
    username: { type: String, required: false, unique: true },
    password: { type: String, required: false },
    email: { type: String, required: true, unique: true },
    code: { type: String, required: true },
});

module.exports = mongoose.model('Authcode', AuthcodeSchema);