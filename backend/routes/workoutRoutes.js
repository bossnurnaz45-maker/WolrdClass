const express = require('express');
const router = express.Router();
const { getAllWorkouts, getWorkoutById, getWorkoutsByDay } = require('../controllers/workoutController');

router.get('/', getAllWorkouts);
router.get('/:id', getWorkoutById);
router.get('/day/:day', getWorkoutsByDay);

module.exports = router;