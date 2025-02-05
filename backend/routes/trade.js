const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const { getUserPositions, saveUserPositions } = require('../services/positionService');
const { sendFuturesLimitSucceedEmail } = require('../utils/email');

const router = express.Router();

router.post('/startTrade', authenticateToken, async (req, res) => {
    const { positionId } = req.body;
    const username = req.user.username;
    try {
        const positions = await getUserPositions(username);
        if (!positions) {
            return res.status(404).send('User not found');
        }

        let positionIndex = positions.futuresPositions.findIndex(
            (pos) => pos.id === positionId
        );
        if (positionIndex === -1) {
            return res.status(404).send("Position not found");
        } else {
            const position = {...positions.futuresPositions[positionIndex]}
            position.orderLimit = 0;
            position.realizedPL += - (1/100) * position.amount
            position.amount -= (1/100 * position.amount)
            
            positions.futuresPositions[positionIndex] = position
            sendFuturesLimitSucceedEmail(username, position);
        }
        await saveUserPositions(username, positions);

        res.json({
            futuresPositions: positions.futuresPositions,
            spotPositions: positions.spotPositions
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;