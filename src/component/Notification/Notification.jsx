import './Notification.css'
import { useEffect } from 'react'

function Notification({ message, type = 'error', onClose }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose()
        }, 3000)

        return () => clearTimeout(timer)
    }, [onClose])

    return (
        <div className={`notification notification--${type}`}>
            <div className="notification__content">
                <span className="notification__icon">
                    {type === 'success' ? '✓' : type === 'warning' ? '⚠' : '✗'}
                </span>
                <span className="notification__message">{message}</span>
            </div>
            <button className="notification__close" onClick={onClose}>
                ×
            </button>
        </div>
    )
}

export default Notification

