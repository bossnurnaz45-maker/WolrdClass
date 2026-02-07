import './WorkoutModal.css'
import { getWorkoutDescription, getWorkoutColor } from '../../utils/workoutData'

function WorkoutModal({ workout, isOpen, onClose, onBook }) {
    if (!isOpen || !workout) return null

    const description = getWorkoutDescription(workout.name)
    const color = getWorkoutColor(workout.name)
    
    // Поддержка как camelCase, так и snake_case для совместимости
    const maxParticipants = workout.maxParticipants || workout.max_participants || 0
    const currentParticipants = workout.currentParticipants || workout.current_participants || 0
    const availableSpots = maxParticipants - currentParticipants

    const handleBook = () => {
        onBook(workout)
        onClose()
    }

    return (
        <div className="workout-modal" onClick={onClose}>
            <div className="workout-modal__content" onClick={(e) => e.stopPropagation()}>
                <button className="workout-modal__close" onClick={onClose}>
                    <ion-icon name="close"></ion-icon>
                </button>
                
                <div className="workout-modal__header">
                    <h2 className="workout-modal__title">{workout.name}</h2>
                    <div className="workout-modal__badge" style={{ backgroundColor: color }}>
                        {workout.name}
                    </div>
                </div>

                <div className="workout-modal__info">
                    <div className="workout-modal__info-item">
                        <ion-icon name="time-outline"></ion-icon>
                        <span>{workout.time} ({workout.duration} мин)</span>
                    </div>
                    <div className="workout-modal__info-item">
                        <ion-icon name="person-outline"></ion-icon>
                        <span>Тренер: {workout.trainer}</span>
                    </div>
                    <div className="workout-modal__info-item">
                        <ion-icon name="people-outline"></ion-icon>
                        <span>Мест: {availableSpots} из {maxParticipants}</span>
                    </div>
                </div>

                <div className="workout-modal__description">
                    <h3 className="workout-modal__description-title">Описание</h3>
                    <p className="workout-modal__description-text">{description}</p>
                </div>

                <button 
                    className="workout-modal__book-button"
                    onClick={handleBook}
                    disabled={availableSpots <= 0}
                    style={{ backgroundColor: color }}
                >
                    {availableSpots <= 0 ? 'Нет свободных мест' : 'Забронировать'}
                </button>
            </div>
        </div>
    )
}

export default WorkoutModal

