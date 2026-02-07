const pool = require('../config/database');
class Workout {
    static async findAll() {
        const result = await pool.query('SELECT * FROM workouts ORDER BY day, time')
        return result.rows;
    }
    static async findById(id) {
        const result = await pool.query('SELECT * FROM workouts WHERE id = $1', [id])
        return result.rows[0]
    }

    static async findByDay(day) {
        const result = await pool.query('SELECT * FROM workouts WHERE day = $1 ORDER BY time', [day])
        return result.rows
    }

    static async updateParticipants(id, currentParticipants) {
        await pool.query('UPDATE workouts SET current_participants = $1 WHERE id = $2',
            [currentParticipants, id])
    }
}

module.exports = Workout