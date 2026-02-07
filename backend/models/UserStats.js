const pool = require('../config/database');

class UserStats {
    static async findByUserId(userId) {
        const result = await pool.query('SELECT * FROM user_stats WHERE user_id = $1', [userId]);
        return result.rows[0];
    }

    static async createOrUpdate(userId, totalVisits, workoutsByType, lastVisit) {
        const existing = await this.findByUserId(userId);
        
        if (existing) {
            const result = await pool.query(
                `UPDATE user_stats 
                 SET total_visits = $1, workouts_by_type = $2, last_visit = $3 
                 WHERE user_id = $4 
                 RETURNING *`,
                [totalVisits, JSON.stringify(workoutsByType), lastVisit, userId]
            );
            return result.rows[0];
        } else {
            const result = await pool.query(
                `INSERT INTO user_stats (user_id, total_visits, workouts_by_type, last_visit) 
                 VALUES ($1, $2, $3, $4) 
                 RETURNING *`,
                [userId, totalVisits, JSON.stringify(workoutsByType), lastVisit]
            );
            return result.rows[0];
        }
    }
}

module.exports = UserStats;