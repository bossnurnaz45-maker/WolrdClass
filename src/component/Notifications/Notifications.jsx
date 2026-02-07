import './Notifications.css'
import { notificationAPI } from '../../services/api'

function Notifications({ notifications, onUpdate }) {
    const handleMarkAsRead = async (notificationId) => {
        try {
            await notificationAPI.markAsRead(notificationId)
            if (onUpdate) onUpdate()
        } catch (error) {
            console.error('Ошибка отметки уведомления:', error)
        }
    }

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'workout_reminder':
                return 'time-outline'
            case 'membership_expiry':
                return 'calendar-outline'
            default:
                return 'notifications-outline'
        }
    }

    const getNotificationColor = (type) => {
        switch (type) {
            case 'workout_reminder':
                return '#4A90E2'
            case 'membership_expiry':
                return '#F39C12'
            default:
                return '#666'
        }
    }

    if (notifications.length === 0) {
        return (
            <div className="notifications__empty">
                <ion-icon name="notifications-outline"></ion-icon>
                <p>Нет новых уведомлений</p>
            </div>
        )
    }

    return (
        <div className="notifications">
            {notifications.map(notification => {
                const icon = getNotificationIcon(notification.type)
                const color = getNotificationColor(notification.type)

                return (
                    <div
                        key={notification.id}
                        className="notifications__item"
                        onClick={() => handleMarkAsRead(notification.id)}
                    >
                        <div className="notifications__item-icon" style={{ backgroundColor: color }}>
                            <ion-icon name={icon}></ion-icon>
                        </div>
                        <div className="notifications__item-content">
                            <p className="notifications__item-message">{notification.message}</p>
                            <span className="notifications__item-time">
                                {new Date(notification.date).toLocaleString('ru-RU', {
                                    day: 'numeric',
                                    month: 'long',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                            </span>
                        </div>
                        {!notification.read && (
                            <div className="notifications__item-dot"></div>
                        )}
                    </div>
                )
            })}
        </div>
    )
}

export default Notifications

