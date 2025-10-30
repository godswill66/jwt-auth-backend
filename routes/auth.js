const express = require('express');
const router = express.Router();
const authService = require('../services/authServices');

router.get('/', authService.getAuth);
router.get('/login', authService.getLogin);
router.get('/register', authService.getRegister);
router.get('/me', authService.getMe);

module.exports = router;
