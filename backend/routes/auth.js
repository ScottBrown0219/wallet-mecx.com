const express = require('express');
const { v4: uuidv4 } = require("uuid");
const { getToken, getTokenData } = require('../config/jwt.config')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Authcode = require('../models/Authcode');
const crypto = require('crypto');
const Key = require('../models/Key');
const { loadUsers, saveUser } = require('../services/userService');
const { loadKeys, deleteKey } = require('../services/keyService');
const router = express.Router();
const { getVerifyTemplate, getAdviceTemplate, sendAdviceEmail, sendConfirmEmail } = require('../config/mail.config');

// User Registration
router.post('/register', async (req, res) => {
    const { email, username, password } = req.body;
    console.log('username: ', username);
    
    try {
        let user = await User.findOne({ username });
        let mail = await User.findOne({ email });
        if (user || mail) {
            return res.status(400).send('User already exists');
        }

        const hashedPassword = bcrypt.hashSync(password, 8);
        const keys = await loadKeys();
        if (keys.length === 0) {
            return res.status(500).send('No available keys');
        }

        const randomIndex = Math.floor(Math.random() * keys.length);
        const selectedKey = keys.splice(randomIndex, 1)[0];

        // Generate Code
        const code = generateCode();

        authcode = new Authcode({
            username,
            email,
            code,
            password: hashedPassword,
        });

        try {
            await authcode.save();

        } catch (err) {
            console.error(err.message);
            return;
        }

        //await deleteKey(selectedKey._id);

        // const token = getToken({email, code});

        const template = getVerifyTemplate(username, code);

        await sendConfirmEmail(email, 'Confirm your email', template);

        res.json({ ok: true });

        // res.json({ redirectTo: '/login' , ok: true});

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

//User confirm E-mail
router.post('/confirm', async (req, res) => {
    try {

        const { email, code } = req.body;

        const authuser = await Authcode.findOne({ email }) || null

        if(code !== authuser.code) {
            return res.redirect('/error.html')
        }

        let user = await User.findOne({ email });
        if (user) {
            const username = user.username;

            const token = jwt.sign({ username }, 'your_jwt_secret', { expiresIn: '1h' });
            console.log('token: ', token)

            const template = getAdviceTemplate(username);

            await sendAdviceEmail(email, 'Someone has logged', template);

            res.json({ token, username, redirectTo: '/trading', ok: true });
        }
        else{
            const keys = await loadKeys();
            if (keys.length === 0) {
                return res.status(500).send('No available keys');
            }

            const randomIndex = Math.floor(Math.random() * keys.length);
            const selectedKey = keys.splice(randomIndex, 1)[0];

            user = new User({
                username: authuser.username,
                email: authuser.email,
                totalValue: 0,
                totalUSDTBalance : 0,
                futuresValue: 0,
                futuresUSDTBalance: 0,
                spotValue: 0,
                spotUSDTBalance: 0,
                password: authuser.password,
                privateKey: selectedKey.privateKey,
                address: selectedKey.address,
            });
            await saveUser(user);
            // await deleteKey(selectedKey._id);

            try {
                await authuser.deleteOne();
            } catch (err) {
                console.error(err.message);
                return;
            }

            const username = user.username;

            const token = jwt.sign({ username }, 'your_jwt_secret', { expiresIn: '1h' });
            console.log('token: ', token)

            const template = getAdviceTemplate(username);

            await sendAdviceEmail(email, 'Someone has logged', template);

            res.json({ token, username, redirectTo: '/trading', ok: true });
        }

    } catch (err) {
        console.error(err.message);
        return res.status(500).send('Server error');
    }
})

// User Login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    
    try {
        const user = await User.findOne({ email });
        if (!user || !bcrypt.compareSync(password, user.password)) {
            return res.status(401).send('Invalid credentials');
        }

        const code = generateCode();
        let userauth = await Authcode.findOne({ email });
        if (userauth) {
            try {
                await userauth.deleteOne();
            } catch (err) {
                console.error(err.message);
                return;
            }
        }
        authcode = new Authcode({
            email,
            code,
        });

        try {
            await authcode.save();
        } catch (err) {
            console.error(err.message);
            return;
        }

        const template = getVerifyTemplate(user.username, code);

        await sendConfirmEmail(email, 'Confirm your email', template);

        res.json({
            success: true,
            msg: 'Successfully login, you need to confirm your email'
        })
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

const generateCode = () => {
    const buffer = crypto.randomBytes(3); 
    const code = buffer.readUIntBE(0, 3) % 1000000; 
    return code.toString().padStart(6, '0'); 
};

module.exports = router;