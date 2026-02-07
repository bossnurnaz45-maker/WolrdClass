const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getUserNotifications, markAsRead } = require('../controllers/notificationController');

router.get('/', auth, getUserNotifications);
router.put('/:notificationId/read', auth, markAsRead);

module.exports = router;