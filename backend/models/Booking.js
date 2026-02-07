const pool = require('../config/database');

class Booking {
    static async findByUserId(userId) {
        const result = await pool.query(
            `SELECT b.*, w.name, w.day, w.time, w.duration, w.trainer, w.studio 
             FROM bookings b
             JOIN workouts w ON b.workout_id = w.id
             WHERE b.user_id = $1 AND b.status = 'active'
             ORDER BY b.date, w.time`,
            [userId]
        );
        return result.rows;
    }

    static async create(userId, workoutId, date) {
        const result = await pool.query(
            'INSERT INTO bookings (user_id, workout_id, date, status) VALUES ($1, $2, $3, $4) RETURNING *',
            [userId, workoutId, date, 'active']
        );
        return result.rows[0];
    }

    static async cancel(bookingId, userId) {
        const result = await pool.query(
            'UPDATE bookings SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 AND user_id = $3 RETURNING *',
            ['cancelled', bookingId, userId]
        );
        return result.rows[0];
    }

    static async findById(bookingId) {
        const result = await pool.query('SELECT * FROM bookings WHERE id = $1', [bookingId]);
        return result.rows[0];
    }
}

module.exports = Booking;