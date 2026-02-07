const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getUserStats } = require('../controllers/statsController');

router.get('/', auth, getUserStats);

module.exports = router;