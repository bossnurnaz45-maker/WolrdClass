const pool = require('../config/database');

class Notification {
    static async findByUserId(userId) {
        const result = await pool.query(
            'SELECT * FROM notifications WHERE user_id = $1 AND read = false ORDER BY date ASC',
            [userId]
        );
        return result.rows;
    }

    static async create(userId, bookingId, type, message, date) {
        const result = await pool.query(
            'INSERT INTO notifications (user_id, booking_id, type, message, date) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [userId, bookingId, type, message, date]
        );
        return result.rows[0];
    }

    static async markAsRead(notificationId, userId) {
        const result = await pool.query(
            'UPDATE notifications SET read = true WHERE id = $1 AND user_id = $2 RETURNING *',
            [notificationId, userId]
        );
        return result.rows[0];
    }
}

module.exports = Notification;