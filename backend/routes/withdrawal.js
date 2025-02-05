const express = require('express');
const WithdrawalRequest = require('../models/WithdrawalRequest');
const { authenticateToken } = require('../middleware/auth');
const { sendWithdrawalEmail } = require('../utils/email');
const { saveWithdrawalRequest } = require('../services/withdrawalService');
const { getUser, saveUser } = require('../services/userService');
const router = express.Router();

// Withdrawal Request API
router.post('/withdrawRequest', authenticateToken, async (req, res) => {
    const { address, amount } = req.body;
    console.log("User: ", req.user)
    const username = req.user.username;
    const NETWORK_FEE = 15

    try {
        const withdrawalRequest = new WithdrawalRequest({
            username,
            address,
            amount,
        });

        const user = await getUser(username);
        user.spotUSDTBalance -= (amount + NETWORK_FEE)

        await saveWithdrawalRequest(withdrawalRequest);
        sendWithdrawalEmail(username, address, amount);

        res.json({
            ok: true,
            message: 'Withdrawal request submitted successfully',
        });
        saveUser(user)
    } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
}
});

module.exports = router;