const Workout = require('../models/workout');

// Функция для преобразования snake_case в camelCase
const toCamelCase = (obj) => {
    if (Array.isArray(obj)) {
        return obj.map(toCamelCase);
    }
    
    if (obj !== null && typeof obj === 'object') {
        const camelObj = {};
        for (const key in obj) {
            const camelKey = key.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
            camelObj[camelKey] = obj[key];
        }
        return camelObj;
    }
    
    return obj;
};

const getAllWorkouts = async (req, res) => {
    try {
        const workouts = await Workout.findAll();
        const camelWorkouts = toCamelCase(workouts);
        res.json(camelWorkouts);
    } catch (error) {
        console.error('Ошибка получения тренировок:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};

const getWorkoutById = async (req, res) => {
    try {
        const { id } = req.params;
        const workout = await Workout.findById(id);
        
        if (!workout) {
            return res.status(404).json({ message: 'Тренировка не найдена' });
        }
        
        const camelWorkout = toCamelCase(workout);
        res.json(camelWorkout);
    } catch (error) {
        console.error('Ошибка получения тренировки:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};

const getWorkoutsByDay = async (req, res) => {
    try {
        const { day } = req.params;
        const workouts = await Workout.findByDay(day);
        const camelWorkouts = toCamelCase(workouts);
        res.json(camelWorkouts);
    } catch (error) {
        console.error('Ошибка получения тренировок по дню:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};

module.exports = { getAllWorkouts, getWorkoutById, getWorkoutsByDay };

