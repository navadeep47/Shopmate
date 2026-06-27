const express = require('express');
const router = express.Router();
const { registerUser,loginuser, refreshuserToken } = require('../controllers/usercontroller');
const verifyEmail = require('../services/verify')


router.post('/register', registerUser);
router.post('/login', loginuser);
router.post('/refresh', refreshuserToken);

module.exports = router;