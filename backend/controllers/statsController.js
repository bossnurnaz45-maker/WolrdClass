const UserStats = require('../models/UserStats');

const getUserStats = async (req, res) => {
    try {
        const userId = req.user.id;
        const stats = await UserStats.findByUserId(userId);
        
        if (!stats) {
            return res.json({
                total_visits: 0,
                workouts_by_type: {},
                last_visit: null
            });
        }

        res.json({
            total_visits: stats.total_visits,
            workouts_by_type: typeof stats.workouts_by_type === 'string' 
                ? JSON.parse(stats.workouts_by_type) 
                : stats.workouts_by_type,
            last_visit: stats.last_visit
        });
    } catch (error) {
        console.error('Ошибка получения статистики:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};

module.exports = { getUserStats };