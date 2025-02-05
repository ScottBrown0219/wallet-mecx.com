const jwt = require('jsonwebtoken');

const getToken = (payLoad) => {
    return jwt.sign({
        data: payLoad
    }, 'SECRET', { expiresIn: '1h' });
}

const getTokenData = (token) => {
    let data = null;
    jwt.verify(token, 'SECRET', (err, decoded) => {
        if(err){
            console.log("Error when obtaining token data")
        } else{
            data = decoded
        }
    })

    return data;
}

module.exports = {
    getToken,
    getTokenData
}