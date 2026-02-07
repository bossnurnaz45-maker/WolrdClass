const Notification = require('../models/Notification');

const getUserNotifications = async (req, res) => {
    try {
        const userId = req.user.id;
        const notifications = await Notification.findByUserId(userId);
        res.json(notifications);
    } catch (error) {
        console.error('Ошибка получения уведомлений:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};

const markAsRead = async (req, res) => {
    try {
        const userId = req.user.id;
        const { notificationId } = req.params;
        
        const notification = await Notification.markAsRead(notificationId, userId);
        
        if (!notification) {
            return res.status(404).json({ message: 'Уведомление не найдено' });
        }
        
        res.json({ message: 'Уведомление отмечено как прочитанное', notification });
    } catch (error) {
        console.error('Ошибка отметки уведомления:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};

module.exports = { getUserNotifications, markAsRead };