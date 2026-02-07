import './BookingsList.css'
import { getWorkoutColor } from '../../utils/workoutData'
import { useState } from 'react'
import { bookingAPI } from '../../services/api'
import ConfirmModal from '../ConfirmModal/ConfirmModal'

function BookingsList({ bookings, onCancel, showAll = true, showNotification }) {
    const [cancellingId, setCancellingId] = useState(null)
    const [confirmModal, setConfirmModal] = useState({ isOpen: false, bookingId: null })

    const handleCancelClick = (bookingId) => {
        setConfirmModal({ isOpen: true, bookingId })
    }

    const handleConfirmCancel = async () => {
        const bookingId = confirmModal.bookingId
        setConfirmModal({ isOpen: false, bookingId: null })
        
        if (!bookingId) return

        setCancellingId(bookingId)
        
        try {
            await bookingAPI.cancel(bookingId)
            if (showNotification) {
                showNotification('Бронирование успешно отменено', 'success')
            }
            onCancel()
        } catch (error) {
            if (showNotification) {
                showNotification(error.message || 'Ошибка при отмене бронирования', 'error')
            }
        } finally {
            setCancellingId(null)
        }
    }

    const handleCancelModal = () => {
        setConfirmModal({ isOpen: false, bookingId: null })
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        })
    }

    const getTimeUntilWorkout = (dateString) => {
        const now = new Date()
        const workoutDate = new Date(dateString)
        const diff = workoutDate - now

        if (diff < 0) return 'Прошло'

        const days = Math.floor(diff / (1000 * 60 * 60 * 24))
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

        if (days > 0) return `Через ${days} дн.`
        if (hours > 0) return `Через ${hours} ч.`
        return `Через ${minutes} мин.`
    }

    if (bookings.length === 0) {
        return (
            <div className="bookings-list__empty">
                <ion-icon name="calendar-outline"></ion-icon>
                <p>Нет активных бронирований</p>
            </div>
        )
    }

    return (
        <div className="bookings-list">
            {bookings.map(booking => {
                if (!booking.name) return null

                const color = getWorkoutColor(booking.name)
                const timeUntil = getTimeUntilWorkout(booking.date)

                return (
                    <div key={booking.id} className="bookings-list__item">
                        <div className="bookings-list__item-header">
                            <div className="bookings-list__item-icon" style={{ backgroundColor: color }}>
                                <ion-icon name="fitness-outline"></ion-icon>
                            </div>
                            <div className="bookings-list__item-info">
                                <h4 className="bookings-list__item-title">{booking.name}</h4>
                                <p className="bookings-list__item-subtitle">{booking.trainer}</p>
                            </div>
                            <div className="bookings-list__item-badge" style={{ backgroundColor: color }}>
                                {booking.name}
                            </div>
                        </div>

                        <div className="bookings-list__item-details">
                            <div className="bookings-list__detail-item">
                                <ion-icon name="calendar-outline"></ion-icon>
                                <span>{formatDate(booking.date)}</span>
                            </div>
                            <div className="bookings-list__detail-item">
                                <ion-icon name="time-outline"></ion-icon>
                                <span>{booking.time} ({booking.duration} мин)</span>
                            </div>
                            <div className="bookings-list__detail-item">
                                <ion-icon name="hourglass-outline"></ion-icon>
                                <span>{timeUntil}</span>
                            </div>
                        </div>

                        <div className="bookings-list__item-actions">
                            <button
                                className="bookings-list__cancel-button"
                                onClick={() => handleCancelClick(booking.id)}
                                disabled={cancellingId === booking.id}
                            >
                                {cancellingId === booking.id ? 'Отмена...' : 'Отменить бронирование'}
                            </button>
                        </div>
                    </div>
                )
            })}
            <ConfirmModal
                isOpen={confirmModal.isOpen}
                message="Вы уверены, что хотите отменить бронирование?"
                onConfirm={handleConfirmCancel}
                onCancel={handleCancelModal}
                confirmText="Отменить бронирование"
                cancelText="Нет, оставить"
            />
        </div>
    )
}

export default BookingsList

