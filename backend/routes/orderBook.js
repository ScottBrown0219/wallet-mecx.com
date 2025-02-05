const express = require('express');
const router = express.Router();
const axios = require('axios');

router.get('/getOrderBook', async (req, res) => {
  
    try {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: 'https://rest.coinapi.io/v1/orderbooks/MEXC_SPOT_BTC_USDT/current',
            headers: { 
                'Accept': 'application/json', 
                'X-CoinAPI-Key': process.env.ORDER_BOOK_API  
            }
        };

        const response = await axios.request(config);
        return response.data;  
    } catch (error) {
        console.error('Error fetching market prices:', error);
        return null;
    }

});


module.exports = router;