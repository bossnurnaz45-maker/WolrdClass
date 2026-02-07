import './Schedule.css'
import { useState, useEffect, useMemo } from 'react'
import { DAYS_OF_WEEK, getStudioColor, getStudioName, STUDIOS } from '../../utils/workoutData'
import WorkoutModal from '../WorkoutModal/WorkoutModal'
import { workoutAPI, bookingAPI } from '../../services/api'
import { useNotification } from '../../hooks/useNotification'
import Notification from '../Notification/Notification'

function Schedule() {
    const { notification, showNotification, hideNotification } = useNotification()
    const [workouts, setWorkouts] = useState([])
    const [selectedWorkout, setSelectedWorkout] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [currentUser, setCurrentUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadData = async () => {
            try {
                const workoutsData = await workoutAPI.getAll()
                setWorkouts(workoutsData)
                
                const user = localStorage.getItem('currentUser')
                if (user) {
                    setCurrentUser(JSON.parse(user))
                }
            } catch (error) {
                console.error('Ошибка загрузки тренировок:', error)
                showNotification('Ошибка загрузки расписания', 'error')
            } finally {
                setLoading(false)
            }
        }
        
        loadData()
    }, [])

    const handleWorkoutClick = (workout) => {
        setSelectedWorkout(workout)
        setIsModalOpen(true)
    }

    const handleBook = async (workout) => {
        if (!currentUser) {
            showNotification('Пожалуйста, войдите в систему для бронирования', 'warning')
            return
        }

        const today = new Date()
        const dayIndex = DAYS_OF_WEEK.findIndex(d => d.key === workout.day)
        const currentDayIndex = today.getDay() === 0 ? 6 : today.getDay() - 1
        
        let daysToAdd = dayIndex - currentDayIndex
        if (daysToAdd < 0) {
            daysToAdd += 7
        }
        
        const workoutDate = new Date(today)
        workoutDate.setDate(today.getDate() + daysToAdd)
        workoutDate.setHours(parseInt(workout.time.split(':')[0]), parseInt(workout.time.split(':')[1]), 0, 0)
        
        try {
            await bookingAPI.create(workout.id, workoutDate.toISOString().split('T')[0])
            showNotification('Тренировка успешно забронирована!', 'success')
            
            const updatedWorkouts = await workoutAPI.getAll()
            setWorkouts(updatedWorkouts)
            setIsModalOpen(false)
        } catch (error) {
            showNotification(error.message || 'Ошибка бронирования', 'error')
        }
    }

    const scheduleData = useMemo(() => {
        const timeSlots = new Set()
        const workoutsByDayAndTime = {}

        workouts.forEach(workout => {
            timeSlots.add(workout.time)
            const key = `${workout.day}_${workout.time}`
            if (!workoutsByDayAndTime[key]) {
                workoutsByDayAndTime[key] = []
            }
            workoutsByDayAndTime[key].push(workout)
        })

        const sortedTimeSlots = Array.from(timeSlots).sort()

        return {
            timeSlots: sortedTimeSlots,
            workoutsByDayAndTime
        }
    }, [workouts])

    const getWorkoutsForDayAndTime = (day, time) => {
        const key = `${day}_${time}`
        return scheduleData.workoutsByDayAndTime[key] || []
    }

    if (loading) {
        return (
            <section className="schedule" id="schedule">
                <div className="schedule__container">
                    <h2 className="schedule__title">Загрузка расписания...</h2>
                </div>
            </section>
        )
    }

    return (
        <section className="schedule" id="schedule">
            <div className="schedule__container">
                <h2 className="schedule__title">Расписание групповых программ</h2>
                
                <div className="schedule__table-wrapper">
                    <table className="schedule__table">
                        <thead>
                            <tr>
                                <th className="schedule__time-header">Время</th>
                                {DAYS_OF_WEEK.map(day => (
                                    <th key={day.key} className="schedule__day-header">
                                        {day.label}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {scheduleData.timeSlots.map(time => (
                                <tr key={time} className="schedule__row">
                                    <td className="schedule__time-cell">{time}</td>
                                    {DAYS_OF_WEEK.map(day => {
                                        const dayWorkouts = getWorkoutsForDayAndTime(day.key, time)
                                        return (
                                            <td key={day.key} className="schedule__cell">
                                                {dayWorkouts.map((workout, index) => (
                                                    <div
                                                        key={`${workout.id}-${index}`}
                                                        className="schedule__workout-item"
                                                        style={{ backgroundColor: getStudioColor(workout.studio) }}
                                                        onClick={() => handleWorkoutClick(workout)}
                                                    >
                                                        <div className="schedule__workout-duration">
                                                            {workout.duration} минут
                                                        </div>
                                                        <div className="schedule__workout-name">
                                                            {workout.name}
                                                        </div>
                                                    </div>
                                                ))}
                                            </td>
                                        )
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="schedule__legend">
                    {Object.entries(STUDIOS).map(([key, studio]) => (
                        <div key={key} className="schedule__legend-item">
                            <div 
                                className="schedule__legend-color"
                                style={{ backgroundColor: studio.color }}
                            />
                            <span className="schedule__legend-label">{studio.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            <WorkoutModal
                workout={selectedWorkout}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onBook={handleBook}
            />
            {notification && (
                <Notification
                    message={notification.message}
                    type={notification.type}
                    onClose={hideNotification}
                />
            )}
        </section>
    )
}

export default Schedule