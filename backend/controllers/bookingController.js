const Booking = require('../models/Booking');
const Workout = require('../models/workout');
const UserStats = require('../models/UserStats');
const Notification = require('../models/Notification');

const getUserBookings = async (req, res) => {
    try {
        const userId = req.user.id;
        const bookings = await Booking.findByUserId(userId);
        res.json(bookings);
    } catch (error) {
        console.error('Ошибка получения бронирований:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};

const createBooking = async (req, res) => {
    try {
        const userId = req.user.id;
        const { workoutId, date } = req.body;

        if (!workoutId || !date) {
            return res.status(400).json({ message: 'ID тренировки и дата обязательны' });
        }

        const workout = await Workout.findById(workoutId);
        if (!workout) {
            return res.status(404).json({ message: 'Тренировка не найдена' });
        }

        if (workout.current_participants >= workout.max_participants) {
            return res.status(400).json({ message: 'Нет свободных мест' });
        }

        const booking = await Booking.create(userId, workoutId, date);
        
        const newParticipants = workout.current_participants + 1;
        await Workout.updateParticipants(workoutId, newParticipants);

        const stats = await UserStats.findByUserId(userId);
        const totalVisits = (stats?.total_visits || 0) + 1;
        const workoutsByType = stats?.workouts_by_type || {};
        const workoutsByTypeParsed = typeof workoutsByType === 'string' ? JSON.parse(workoutsByType) : workoutsByType;
        workoutsByTypeParsed[workout.name] = (workoutsByTypeParsed[workout.name] || 0) + 1;

        await UserStats.createOrUpdate(userId, totalVisits, workoutsByTypeParsed, new Date());

        const reminderDate = new Date(date);
        reminderDate.setHours(reminderDate.getHours() - 2);
        await Notification.create(
            userId,
            booking.id,
            'reminder',
            `Напоминание: тренировка "${workout.name}" через 2 часа`,
            reminderDate
        );

        const bookingWithWorkout = await Booking.findByUserId(userId);
        const createdBooking = bookingWithWorkout.find(b => b.id === booking.id);

        res.status(201).json({ message: 'Бронирование создано', booking: createdBooking });
    } catch (error) {
        console.error('Ошибка создания бронирования:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};

const cancelBooking = async (req, res) => {
    try {
        const userId = req.user.id;
        const { bookingId } = req.params;

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.status(404).json({ message: 'Бронирование не найдено' });
        }

        if (booking.user_id !== userId) {
            return res.status(403).json({ message: 'Нет доступа к этому бронированию' });
        }

        const cancelledBooking = await Booking.cancel(bookingId, userId);

        const workout = await Workout.findById(booking.workout_id);
        if (workout) {
            const newParticipants = Math.max(0, workout.current_participants - 1);
            await Workout.updateParticipants(workout.id, newParticipants);
        }

        res.json({ message: 'Бронирование отменено', booking: cancelledBooking });
    } catch (error) {
        console.error('Ошибка отмены бронирования:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};

module.exports = { getUserBookings, createBooking, cancelBooking };

